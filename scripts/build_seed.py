"""Genera assets/js/seed.js a partir de data/proyecto-13.json.

El sistema carga primero localStorage; si no existe, usa el JSON del repositorio
(via fetch) y, como respaldo para abrir index.html con file://, usa este seed.

Uso:
    python scripts/build_seed.py            # NN por defecto: 13
    python scripts/build_seed.py 12         # otro numero de lista
"""
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
NN = sys.argv[1].zfill(2) if len(sys.argv) > 1 else "13"

data_file = ROOT / "data" / f"proyecto-{NN}.json"
out_file = ROOT / "assets" / "js" / "seed.js"

data = json.loads(data_file.read_text(encoding="utf-8"))
out_file.write_text(
    "/* Generado por scripts/build_seed.py desde data/proyecto-%s.json. No editar a mano. */\n"
    "window.SEED_DATA = %s;\n" % (NN, json.dumps(data, ensure_ascii=False, indent=2)),
    encoding="utf-8",
)
print(f"OK -> {out_file} ({out_file.stat().st_size} bytes)")
