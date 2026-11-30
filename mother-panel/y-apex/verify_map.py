# © يوسف الحمزي — 170477919+yswef@users.noreply.github.com
"""Check this package's manifest; this does not install or validate the host."""
import hashlib
import json
from pathlib import Path, PurePosixPath
import sys

ROOT = Path(__file__).resolve().parent


def main():
    mapping = json.loads((ROOT / 'MAP.json').read_text(encoding='utf-8'))
    if mapping.get('app_id') != 7 or mapping.get('format') != 'y-apex-map-proposal-v1':
        raise ValueError('Unexpected map identity or format')
    seen = set()
    for order, entry in enumerate(mapping['files'], 1):
        name = entry['path']
        path = PurePosixPath(name)
        if (entry['order'] != order or not name or path.is_absolute()
                or '..' in path.parts or str(path) != name or name in seen):
            raise ValueError(f'Invalid path or order: {name}')
        if any(dependency not in seen for dependency in entry['after']):
            raise ValueError(f'Dependency is missing or out of order: {name}')
        candidate = ROOT
        for component in path.parts:
            candidate = candidate / component
            if candidate.is_symlink():
                raise ValueError(f'Symlink is not allowed: {name}')
        if not candidate.is_file():
            raise ValueError(f'Missing file: {name}')
        if hashlib.sha256(candidate.read_bytes()).hexdigest() != entry['sha256']:
            raise ValueError(f'Hash mismatch: {name}')
        seen.add(name)
    actual = {p.relative_to(ROOT).as_posix() for p in ROOT.rglob('*') if p.is_file()}
    if actual != seen | {'MAP.json'}:
        raise ValueError(f'Unlisted or missing files: {actual ^ (seen | {"MAP.json"})}')
    if not {'MOTHER_PANEL_HANDOFF.md', 'app.json', 'index.html', 'verify_map.py'} <= seen:
        raise ValueError('Required package file missing')
    print('Local package map, order and SHA-256 checks passed. Installation is NOT verified.')


if __name__ == '__main__':
    try:
        main()
    except (ValueError, KeyError, OSError, TypeError) as exc:
        print(f'Verification failed: {exc}', file=sys.stderr)
        sys.exit(1)
# © يوسف الحمزي — 170477919+yswef@users.noreply.github.com
