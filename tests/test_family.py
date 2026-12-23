"""Planul de familie: notificarea instant (Supabase Realtime) simulată, fără rețea."""
MOCK = """()=>{
  const A=window.__MPB_ACCT.ACCT, cbs={};
  const key=Object.keys(localStorage).find(k=>k.startsWith('nutrimed')&&!k.includes('-'));
  const row={data:JSON.parse((key&&localStorage.getItem(key))||'{}'),updated_at:new Date(Date.now()+5000).toISOString(),updated_by:'u-ana'};
  const q={select(){return q},eq(){return q},order(){return Promise.resolve({data:[]})},maybeSingle(){return Promise.resolve({data:row})}};
  A.sb={channel(){const ch={on(t,f,cb){cbs[f.table]=cb;return ch},subscribe(cb){cb('SUBSCRIBED');return ch}};return ch},removeChannel(){},from(){return q}};
  A.user={id:'u-me'}; A.fam={id:'F1',members:[{user_id:'u-ana',name:'Ana'},{user_id:'u-me',name:'Eu'}]};
  window.__MPB_ACCT.famRt(); window.__cbs=cbs; return [A.rtOk,Object.keys(cbs).sort()];
}"""

def test_family_realtime_notifications(page_factory, base_url):
    pg, w = page_factory('ro', test_hooks=True)
    pg.goto(base_url + '/'); pg.wait_for_function('!!window.__MPB_ACCT')
    assert pg.evaluate(MOCK) == [True, ['families', 'family_members']]
    pg.evaluate("()=>window.__cbs.families({new:{updated_by:'u-ana',updated_at:new Date(Date.now()+5000).toISOString()}})")
    pg.wait_for_timeout(800)
    assert 'Planul familiei a fost modificat' in pg.inner_text('#toast') and 'Ana' in pg.inner_text('#toast')
    pg.evaluate("()=>{document.getElementById('toast').textContent='-';window.__MPB_ACCT.ACCT.saving=Date.now();window.__cbs.families({new:{updated_by:'u-me',updated_at:new Date(Date.now()+99999).toISOString()}})}")
    pg.wait_for_timeout(600)
    assert pg.inner_text('#toast') == '-', 'propria salvare nu trebuie anunțată'
    pg.evaluate("()=>window.__cbs.family_members({new:{user_id:'u-ion',name:'Ion'}})"); pg.wait_for_timeout(600)
    assert 'Un membru nou' in pg.inner_text('#toast') and 'Ion' in pg.inner_text('#toast')
