import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(__file__), '..', 'tools', 'scrape'))
import mp_local as m  # noqa: E402


def test_fix_ll_swaps_and_drops():
    assert m.fix_ll('26.04', '44.43') == ('44.43', '26.04')  # lat/lon inversate în sursă
    assert m.fix_ll('44.4', '26.1') == ('44.4', '26.1')
    assert m.fix_ll('60.12', '23.6') == ('', '')  # în afara României
    assert m.fix_ll('', '') == ('', '')


def test_zone_ignores_far_stores_and_is_capped():
    pts = [(44.43, 26.10), (44.45, 26.05), (44.40, 26.15), (26.04, 44.43), (60.1, 23.6)]
    cl, cg, half = m.zone(pts)
    assert 44.3 < cl < 44.6 and 25.9 < cg < 26.3
    assert half <= 30
    spread = [(44.0 + i * 0.1, 26.0) for i in range(8)]
    assert m.zone(spread)[2] <= 30
