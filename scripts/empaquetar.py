"""Empaqueta el sitio estático y la aplicación del caso para publicarlos.

Genera:
    dist/sitio/                     carpeta lista para arrastrar a Cloudflare Pages
    dist/ti3062-13-sitio.zip        sitio estático comprimido
    dist/caso-soc13.zip             aplicación del caso para web-13 y bd-13
    dist/caso-soc13.tar.gz          la misma aplicación en tar.gz (bd-13 sin unzip)

Uso:
    python scripts/empaquetar.py
"""
import shutil
import tarfile
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
SITE = DIST / "sitio"

SITE_TOP = ["index.html", "404.html", "_headers", "robots.txt"]
SITE_DIRS = ["assets", "data"]
APP_DIR = ROOT / "deploy" / "caso-soc13"
SKIP_PARTS = {"__pycache__", ".pytest_cache"}


def site_files():
    for name in SITE_TOP:
        yield ROOT / name
    for name in SITE_DIRS:
        for path in (ROOT / name).rglob("*"):
            if path.is_file() and not (SKIP_PARTS & set(path.parts)):
                yield path


def app_files():
    for path in APP_DIR.rglob("*"):
        if path.is_file() and not (SKIP_PARTS & set(path.parts)):
            yield path


def main():
    if SITE.exists():
        shutil.rmtree(SITE)
    SITE.mkdir(parents=True)

    files = list(site_files())
    for path in files:
        target = SITE / path.relative_to(ROOT)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(path, target)

    with zipfile.ZipFile(DIST / "ti3062-13-sitio.zip", "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for path in files:
            z.write(path, path.relative_to(ROOT).as_posix())

    apps = list(app_files())
    with zipfile.ZipFile(DIST / "caso-soc13.zip", "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for path in apps:
            z.write(path, (Path("caso-soc13") / path.relative_to(APP_DIR)).as_posix())

    with tarfile.open(DIST / "caso-soc13.tar.gz", "w:gz") as tar:
        for path in apps:
            tar.add(path, arcname=(Path("caso-soc13") / path.relative_to(APP_DIR)).as_posix())

    site_bytes = (DIST / "ti3062-13-sitio.zip").stat().st_size
    app_bytes = (DIST / "caso-soc13.zip").stat().st_size
    tar_bytes = (DIST / "caso-soc13.tar.gz").stat().st_size
    print(f"OK  dist/sitio/ ({len(files)} archivos)")
    print(f"OK  dist/ti3062-13-sitio.zip ({site_bytes:,} bytes)")
    print(f"OK  dist/caso-soc13.zip ({app_bytes:,} bytes, {len(apps)} archivos)")
    print(f"OK  dist/caso-soc13.tar.gz ({tar_bytes:,} bytes)")


if __name__ == "__main__":
    main()
