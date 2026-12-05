#!/usr/bin/env python3
"""SG@Art v1.3.0 - Création locale d'une archive ZIP portable du projet.

Aucune dépendance : bibliothèque standard Python uniquement.
Le fichier sg-art.zip est créé à la racine du projet ; ce script ne l'ajoute
pas au dépôt Git.

Usage :
    python3 scripts/create-archive.py
"""

from __future__ import annotations

import os
import sys
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

VERSION = "1.3.0"
ROOT = Path(__file__).resolve().parent.parent
ARCHIVE = ROOT / "sg-art.zip"
TEMP_ARCHIVE = ROOT / "sg-art.zip.tmp"
ARCHIVE_ROOT = "SG-Art"

# Métadonnées Git, caches et dépendances locales.
EXCLUDED_DIRS = {
    ".git",
    "__pycache__",
    ".pytest_cache",
    ".mypy_cache",
    ".ruff_cache",
    ".venv",
    "venv",
    "node_modules",
}

# Fichiers système ou temporaires.
EXCLUDED_FILES = {".DS_Store", "Thumbs.db", "desktop.ini"}
EXCLUDED_SUFFIXES = {".pyc", ".pyo", ".tmp", ".swp", ".bak", ".log"}

# Garde-fou sécurité : ne jamais embarquer de secrets par erreur.
SENSITIVE_SUFFIXES = {".pem", ".key", ".p12", ".pfx"}
SENSITIVE_PREFIXES = (".env",)

# Date fixe pour obtenir une archive reproductible (même contenu = même ZIP).
FIXED_DATE = (1980, 1, 1, 0, 0, 0)
FILE_MODE = 0o644


def is_excluded(path: Path) -> bool:
    """Indique si un fichier doit être ignoré."""
    name = path.name
    lower = name.lower()
    return (
        name in EXCLUDED_FILES
        or lower.endswith(tuple(EXCLUDED_SUFFIXES))
        or lower.endswith(tuple(SENSITIVE_SUFFIXES))
        or lower.startswith(SENSITIVE_PREFIXES)
        or path in (ARCHIVE, TEMP_ARCHIVE)
    )


def collect_files() -> list[Path]:
    """Liste triée des fichiers à archiver, sans suivre les liens symboliques."""
    files: list[Path] = []
    for dirpath, dirnames, filenames in os.walk(ROOT, followlinks=False):
        dirnames[:] = sorted(d for d in dirnames if d not in EXCLUDED_DIRS)
        for filename in sorted(filenames):
            path = Path(dirpath) / filename
            if path.is_symlink() or is_excluded(path):
                continue
            try:
                path.resolve().relative_to(ROOT)
            except ValueError:
                continue
            files.append(path)
    return sorted(files)


def build_archive(files: list[Path]) -> None:
    """Écrit l'archive dans un fichier temporaire, puis la renomme."""
    try:
        with ZipFile(
            TEMP_ARCHIVE, "w", compression=ZIP_DEFLATED, compresslevel=9
        ) as archive:
            for path in files:
                rel = path.relative_to(ROOT).as_posix()
                info = ZipInfo(f"{ARCHIVE_ROOT}/{rel}", date_time=FIXED_DATE)
                info.compress_type = ZIP_DEFLATED
                info.external_attr = FILE_MODE << 16
                archive.writestr(info, path.read_bytes(), compresslevel=9)
        TEMP_ARCHIVE.replace(ARCHIVE)
    finally:
        TEMP_ARCHIVE.unlink(missing_ok=True)


def main() -> int:
    files = collect_files()
    if not files:
        print("Aucun fichier à archiver.", file=sys.stderr)
        return 1

    try:
        build_archive(files)
    except OSError as error:
        print(f"Échec de la création de l'archive : {error}", file=sys.stderr)
        return 1

    size_kb = ARCHIVE.stat().st_size / 1024
    print(f"SG@Art v{VERSION} - archive créée : {ARCHIVE} ({len(files)} fichiers, {size_kb:.1f} Ko)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
