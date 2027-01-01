import importlib.util
import os

spec = importlib.util.spec_from_file_location('up', os.path.join(os.path.dirname(__file__), '..', 'tools', 'update_prices.py'))
up = importlib.util.module_from_spec(spec)
spec.loader.exec_module(up)


def P(items):
    return {'stores': {k: {'items': {'tocata': v}} for k, v in items.items()}}


def test_removes_too_cheap_without_pack_and_too_expensive():
    p = P({'a': {'p': 19.3, 'pack': 1000}, 'b': {'p': 19.3, 'lbl': 'CARNE TOCATA PORC VRAC'}, 'c': {'p': 20.9, 'pack': 500},
           'd': {'p': 10.39, 'lbl': 'CARNE TOCATA DE VITE'}, 'e': {'p': 60, 'pack': 500}})
    out = {o[1] for o in up.sanity(p)}
    assert out == {'d', 'e'}
    assert 'tocata' in p['stores']['a']['items']


def test_keeps_cheap_bargain_with_known_pack_and_needs_four_chains():
    p = P({'a': {'p': 19.3, 'pack': 1000}, 'b': {'p': 19.0, 'pack': 1000}, 'c': {'p': 20.0, 'pack': 1000}, 'd': {'p': 9.0, 'pack': 1000}})
    assert up.sanity(p) == []
    assert up.sanity(P({'a': {'p': 10, 'pack': 1}, 'b': {'p': 100, 'pack': 1}, 'c': {'p': 10, 'pack': 1}})) == []
