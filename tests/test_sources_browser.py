"""/sources counts live measures through the hand-kept map in sources.json. A measure whose source label
isn't in the map is missing from every count, so this names it. Data comes from the live API."""

from __future__ import annotations

import pytest

pytestmark = pytest.mark.browser


def test_every_live_measure_has_a_source(browser, site_url):
    context = browser.new_context(viewport={"width": 1440, "height": 900})
    page = context.new_page()
    page.goto(site_url + "/sources", wait_until="load")
    page.wait_for_function("!document.getElementById('src-order').disabled", timeout=30000)
    unsorted = page.locator("#src-unsorted .src-measures a").all_text_contents()
    empty = page.evaluate(
        "[...document.querySelectorAll('.src-row')].filter(r => !r.querySelector('.src-measures')).map(r => r.dataset.source)")

    page.select_option("#src-order", "count")
    counts = [int(text.split()[0]) if text else 0
              for text in page.locator("#src-ranked [data-count]").all_text_contents()]
    page.fill("#src-search", "pothole")
    matches = page.locator(".src-row:visible").evaluate_all("rows => rows.map(r => r.dataset.source)")
    context.close()

    assert not unsorted, f"add these measures' source labels to sources.json: {unsorted}"
    assert not empty, f"sources.json lists sources no live measure uses: {empty}"
    assert counts == sorted(counts, reverse=True) and counts[0] > 10
    assert matches == ["city-311"]
