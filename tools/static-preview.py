"""Add an initial offline render for file viewers with scripting disabled."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


def prerender(path: Path) -> None:
    html = path.read_text(encoding="utf-8")
    if "<app-root><noscript>" not in html:
        raise ValueError("Run npm run preview before adding the snapshot.")
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROME_BIN"))
        page = browser.new_page(offline=True)
        page.goto(path.as_uri())
        page.wait_for_selector("app-stage h1")
        page.evaluate("document.fonts.ready")
        page.wait_for_function("[...document.images].every(img => img.naturalWidth > 0)")
        styles = page.evaluate("""
          [...document.querySelectorAll('head style')].slice(1)
            .map(style => style.textContent).join('\\n')
        """)
        root = page.locator("app-root").evaluate("el => el.outerHTML")
        browser.close()
    start = html.index("<app-root>")
    end = html.index("</app-root>") + len("</app-root>")
    html = html[:start] + root + html[end:]
    path.write_text(html.replace("</head>", f"<style>{styles}</style></head>", 1), encoding="utf-8")


if __name__ == "__main__":
    prerender(Path(__file__).resolve().parents[1] / "dist/mxminidv-demo.html")
