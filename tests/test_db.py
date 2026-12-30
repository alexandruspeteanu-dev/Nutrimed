"""Baza de date (Supabase): ștergerea contului, planul de familie cu Premium și regulile de acces (RLS).

Rulează fișierele SQL din supabase/ într-un Postgres gol, peste o imitație minimă a Supabase
(tests/db/supabase_stub.sql), apoi joacă rolul unor utilizatori reali.
Are nevoie de un Postgres: variabila PGURL (în GitHub o pune workflow-ul), altfel testele se sar.
"""
import json
import os
import subprocess
import uuid

import pytest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PGURL = os.environ.get('PGURL')
pytestmark = pytest.mark.skipif(not PGURL, reason='fără Postgres (PGURL)')

FILES = ['tests/db/supabase_stub.sql', 'supabase/schema_full.sql', 'supabase/subscriptions.sql',
         'supabase/subscriptions_grants.sql', 'supabase/delete_account.sql', 'supabase/owner_keys.sql',
         'supabase/realtime.sql', 'supabase/premium_gate.sql']


def psql(sql, db=None):
    r = subprocess.run(['psql', db or DB, '-X', '-q', '-At', '-v', 'ON_ERROR_STOP=1', '-c', sql],
                       capture_output=True, text=True)
    return r.returncode, (r.stdout.strip() + r.stderr.strip())


def ok(sql):
    rc, out = psql(sql)
    assert rc == 0, out
    return out


def as_user(uid, sql, email=None):
    """Rulează sql ca utilizator logat (rolul authenticated, auth.uid() = uid). Întoarce (cod, text)."""
    claims = json.dumps({'sub': uid, 'email': email or f'{uid[:8]}@test.ro', 'role': 'authenticated'})
    pre = (f"begin; set local role authenticated; select set_config('request.jwt.claim.sub','{uid}',true) \\g /dev/null\n"
           f"select set_config('request.jwt.claims','{claims}',true) \\g /dev/null\n")
    r = subprocess.run(['psql', DB, '-X', '-q', '-At', '-v', 'ON_ERROR_STOP=1'],
                       input=pre + sql.rstrip().rstrip(';') + ';\ncommit;\n', capture_output=True, text=True)
    return r.returncode, (r.stdout.strip() + r.stderr.strip())


def as_anon(sql):
    r = subprocess.run(['psql', DB, '-X', '-q', '-At', '-v', 'ON_ERROR_STOP=1'],
                       input='begin; set local role anon;\n' + sql.rstrip().rstrip(';') + ';\ncommit;\n',
                       capture_output=True, text=True)
    return r.returncode, (r.stdout.strip() + r.stderr.strip())


DB = None


@pytest.fixture(scope='module', autouse=True)
def db():
    global DB
    name = 'cbtest_' + uuid.uuid4().hex[:8]
    rc, out = psql(f'create database {name}', PGURL)
    assert rc == 0, out
    DB = PGURL.rsplit('/', 1)[0] + '/' + name if PGURL.count('/') >= 3 else name
    for f in FILES:
        r = subprocess.run(['psql', DB, '-X', '-q', '-v', 'ON_ERROR_STOP=1', '-f', os.path.join(ROOT, f)],
                           capture_output=True, text=True)
        assert r.returncode == 0, f + ': ' + r.stderr
    yield
    psql(f'drop database if exists {name} with (force)', PGURL)


def user(premium=False, cancel=False):
    uid = str(uuid.uuid4())
    ok(f"insert into auth.users(id,email) values ('{uid}','{uid[:8]}@test.ro');"
       f"insert into public.profiles(id,data) values ('{uid}','{{\"x\":1}}');"
       f"insert into public.ratings(user_id,recipe_id,stars) values ('{uid}','r1',5);")
    if premium:
        ok(f"insert into public.subscriptions(user_id,customer_id,status,price_id,current_period_end,cancel_at_period_end) "
           f"values ('{uid}','cus_{uid[:8]}','active','price_y',now()+interval '30 days',{str(cancel).lower()})")
    return uid


def count(sql):
    return int(ok(sql))


# ---------- ștergerea contului ----------

def test_delete_account_removes_everything_and_passes_family_on():
    a, b, c = user(premium=True, cancel=True), user(), user()
    rc, out = as_user(a, "select (public.create_family('{\"plan\":1}'::jsonb,'A')->>'code')")
    assert rc == 0, out
    code = out.splitlines()[-1]
    for u in (b, c):
        rc, out = as_user(u, f"select public.join_family('{code}','m')")
        assert rc == 0, out
    fid = ok(f"select family_id from public.family_members where user_id='{a}'")

    rc, out = as_user(a, 'select public.delete_my_account()')
    assert rc == 0, out
    for t, col in (('auth.users', 'id'), ('public.profiles', 'id'), ('public.ratings', 'user_id'),
                   ('public.family_members', 'user_id'), ('public.subscriptions', 'user_id')):
        assert count(f"select count(*) from {t} where {col}='{a}'") == 0, t
    # familia rămâne, cu primul membru rămas ca administrator
    assert ok(f"select owner from public.families where id='{fid}'") == b
    assert ok(f"select role from public.family_members where user_id='{b}'") == 'owner'
    # datele celorlalți nu se ating
    assert count(f"select count(*) from public.profiles where id in ('{b}','{c}')") == 2

    for u in (b, c):
        rc, out = as_user(u, 'select public.delete_my_account()')
        assert rc == 0, out
    assert count(f"select count(*) from public.families where id='{fid}'") == 0, 'ultimul membru șterge familia'


def test_delete_account_refused_while_subscription_renews():
    a = user(premium=True, cancel=False)
    rc, out = as_user(a, 'select public.delete_my_account()')
    assert rc != 0 and 'activesub' in out
    assert count(f"select count(*) from auth.users where id='{a}'") == 1
    ok(f"update public.subscriptions set cancel_at_period_end=true where user_id='{a}'")
    rc, out = as_user(a, 'select public.delete_my_account()')
    assert rc == 0, out
    assert count(f"select count(*) from auth.users where id='{a}'") == 0


def test_delete_account_needs_login():
    rc, out = as_anon('select public.delete_my_account()')
    assert rc != 0 and ('permission denied' in out or 'noauth' in out)


# ---------- planul de familie și Premium ----------

def test_family_needs_premium():
    free, prem, other = user(), user(premium=True, cancel=True), user()
    rc, out = as_user(free, "select public.create_family('{}'::jsonb,'x')")
    assert rc != 0 and 'premium' in out
    rc, out = as_user(prem, "select (public.create_family('{}'::jsonb,'x')->>'code')")
    assert rc == 0, out
    code = out.splitlines()[-1]
    fid = ok(f"select family_id from public.family_members where user_id='{prem}'")
    rc, out = as_user(free, f"select public.join_family('{code}','m')")
    assert rc == 0, out
    rc, out = as_user(free, f"update public.families set data='{{\"v\":2}}' where id='{fid}' returning 1")
    assert rc == 0 and out.endswith('1'), 'membrul gratuit poate salva cât familia are Premium'
    # abonamentul expiră: planul nu se mai poate salva și nimeni nu mai poate intra
    ok(f"update public.subscriptions set current_period_end=now()-interval '1 day' where user_id='{prem}'")
    rc, out = as_user(free, f"update public.families set data='{{\"v\":3}}' where id='{fid}' returning 1")
    assert rc == 0 and not out.endswith('1')
    assert ok(f"select data->>'v' from public.families where id='{fid}'") == '2'
    rc, out = as_user(other, f"select public.join_family('{code}','o')")
    assert rc != 0 and 'noprem' in out


def test_family_member_cannot_change_code_or_owner():
    p, m = user(premium=True, cancel=True), user()
    code = as_user(p, "select (public.create_family('{}'::jsonb,'x')->>'code')")[1].splitlines()[-1]
    as_user(m, f"select public.join_family('{code}','m')")
    fid = ok(f"select family_id from public.family_members where user_id='{p}'")
    rc, out = as_user(m, f"update public.families set code='HACKED12', owner='{m}' where id='{fid}'")
    assert rc == 0, out
    assert ok(f"select code from public.families where id='{fid}'") == code
    assert ok(f"select owner from public.families where id='{fid}'") == p
    rc, out = as_user(m, f"insert into public.family_members(user_id,family_id,role) values ('{user()}','{fid}','owner')")
    assert rc != 0
    rc, out = as_user(m, f"select public.remove_family_member('{p}')")
    assert rc != 0 and 'notowner' in out


# ---------- cine ce poate vedea ----------

def test_users_only_see_their_own_rows():
    a, b = user(premium=True, cancel=True), user()
    for t, col in (('public.profiles', 'id'), ('public.ratings', 'user_id'), ('public.subscriptions', 'user_id')):
        rc, out = as_user(b, f"select count(*) from {t} where {col}='{a}'")
        assert rc == 0 and out.endswith('0'), t
        rc, out = as_user(b, f"update {t} set {col}={col} where {col}='{a}' returning 1")
        assert not out.endswith('1'), t
    rc, out = as_user(b, f"delete from public.profiles where id='{a}' returning 1")
    assert not out.endswith('1')
    assert count(f"select count(*) from public.profiles where id='{a}'") == 1


def test_nobody_can_grant_themselves_premium():
    b = user()
    rc, out = as_user(b, f"insert into public.subscriptions(user_id,status,current_period_end) values ('{b}','active',now()+interval '1 year')")
    assert rc != 0
    rc, out = as_user(b, 'select public.is_premium()')
    assert out.endswith('f')
    rc, out = as_anon("select count(*) from public.subscriptions")
    assert rc != 0 or out.endswith('0')


def test_anon_cannot_read_private_tables():
    user(premium=True, cancel=True)
    for t in ('public.profiles', 'public.ratings', 'public.subscriptions', 'public.families',
              'public.family_members', 'public.client_errors', 'public.owner_keys'):
        rc, out = as_anon(f'select count(*) from {t}')
        assert rc != 0 or out.endswith('0'), t
    rc, out = as_anon("insert into public.client_errors(msg) values ('x')")
    assert rc == 0, 'aplicația poate trimite erori fără cont'
    rc, out = as_anon("select count(*) from public.recipe_ratings")
    assert rc == 0, 'media notelor e publică'


def test_owner_keys_only_for_plan_owner():
    a = user()
    rc, out = as_user(a, f"insert into public.owner_keys(user_id,priv,pub) values ('{a}','{{}}','p')")
    assert rc != 0, 'doar proprietarul planului își poate salva cheia'
