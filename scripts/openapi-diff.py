#!/usr/bin/env python3
"""Compare two LearningSuite OpenAPI specs.

Usage:
    python3 scripts/openapi-diff.py OLD.json NEW.json

Lists new, removed, and changed endpoints (summary, description, deprecated,
parameters, request body, responses) and new, removed, and changed schemas,
each change as a unified diff.
"""

import difflib
import json
import sys

METHODS = ['get', 'post', 'put', 'patch', 'delete']


def dump(value):
    return json.dumps(value, indent=1, sort_keys=True, ensure_ascii=False)


def udiff(old, new, indent='    '):
    lines = difflib.unified_diff(dump(old).splitlines(), dump(new).splitlines(), lineterm='', n=2)
    return '\n'.join(indent + line for line in list(lines)[2:])


def operations(spec):
    ops = {}
    for path, item in spec.get('paths', {}).items():
        for method in METHODS:
            if method in item:
                ops[(method.upper(), path)] = item[method]
    return ops


def main(old_file, new_file):
    old = json.load(open(old_file, encoding='utf-8'))
    new = json.load(open(new_file, encoding='utf-8'))
    print(f"# {old_file} ({old['info'].get('version')}) -> {new_file} ({new['info'].get('version')})\n")

    old_ops, new_ops = operations(old), operations(new)

    print('## New endpoints')
    for key in sorted(set(new_ops) - set(old_ops)):
        op = new_ops[key]
        print(f"- {key[0]} {key[1]} | {op.get('summary')} | tags={op.get('tags')}")

    print('\n## Removed endpoints')
    for key in sorted(set(old_ops) - set(new_ops)):
        print(f"- {key[0]} {key[1]} | {old_ops[key].get('summary')}")

    print('\n## Changed endpoints')
    for key in sorted(set(old_ops) & set(new_ops)):
        a, b = old_ops[key], new_ops[key]
        if dump(a) == dump(b):
            continue
        print(f'\n### {key[0]} {key[1]}')
        for field in sorted(set(a) | set(b)):
            if dump(a.get(field)) == dump(b.get(field)):
                continue
            if field == 'parameters':
                pa = {(p.get('in'), p.get('name')): p for p in a.get(field, [])}
                pb = {(p.get('in'), p.get('name')): p for p in b.get(field, [])}
                for name in sorted(set(pb) - set(pa)):
                    print(f'  + param {name}: {dump(pb[name])}')
                for name in sorted(set(pa) - set(pb)):
                    print(f'  - param {name}')
                for name in sorted(set(pa) & set(pb)):
                    if dump(pa[name]) != dump(pb[name]):
                        print(f'  ~ param {name}:\n{udiff(pa[name], pb[name])}')
            else:
                print(f'  ~ {field}:\n{udiff(a.get(field), b.get(field))}')

    sa = old.get('components', {}).get('schemas', {})
    sb = new.get('components', {}).get('schemas', {})
    print('\n## New schemas')
    for name in sorted(set(sb) - set(sa)):
        print(f'- {name}')
    print('\n## Removed schemas')
    for name in sorted(set(sa) - set(sb)):
        print(f'- {name}')
    print('\n## Changed schemas')
    for name in sorted(set(sa) & set(sb)):
        if dump(sa[name]) != dump(sb[name]):
            print(f'\n### {name}\n{udiff(sa[name], sb[name])}')

    for comp in sorted(set(old.get('components', {})) | set(new.get('components', {})) - {'schemas'}):
        if comp != 'schemas' and dump(old['components'].get(comp)) != dump(new['components'].get(comp)):
            print(f"\n## Component '{comp}' changed\n{udiff(old['components'].get(comp), new['components'].get(comp))}")
    for top in ('info', 'servers'):
        if dump(old.get(top)) != dump(new.get(top)):
            print(f'\n## {top} changed\n{udiff(old.get(top), new.get(top))}')


if __name__ == '__main__':
    if len(sys.argv) != 3:
        sys.exit('Usage: python3 scripts/openapi-diff.py OLD.json NEW.json')
    main(sys.argv[1], sys.argv[2])
