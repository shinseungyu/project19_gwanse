# -*- coding: utf-8 -*-
"""
scripts/content/postNN.py 에 한 편씩 쓴 글을 모아 data/posts.json 을 만든다.

본문을 JSON 에 직접 쓰면 \\n 이스케이프 때문에 읽기도 고치기도 어려워서,
글마다 파이썬 삼중따옴표로 쓰고 여기서 한 번에 직렬화한다.

    python scripts/build-posts.py

검사 항목: 필수 필드, id 중복, 파일명과 id 일치, 본문 최소 길이.
"""
import importlib.util
import json
import pathlib
import sys

sys.stdout.reconfigure(encoding='utf-8', errors='replace')
sys.stderr.reconfigure(encoding='utf-8', errors='replace')

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONTENT_DIR = ROOT / 'scripts' / 'content'
OUT = ROOT / 'data' / 'posts.json'

REQUIRED = ('id', 'title', 'date', 'category', 'summary', 'content', 'tags')
# 본문이 너무 짧으면 '가치가 별로 없는 콘텐츠' 판정의 원인이 된다. 최소선을 강제한다.
MIN_CONTENT = 1500
# 아직 보강 전인 글. 여기 있는 id 는 짧아도 실패 대신 경고만 낸다. 보강하면 목록에서 지운다.
PENDING_REWRITE = {3, 4, 7, 11, 14, 15}


def load(path: pathlib.Path) -> dict:
    spec = importlib.util.spec_from_file_location(path.stem, path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.POST


def main() -> int:
    posts, errors, seen = [], [], set()
    for path in sorted(CONTENT_DIR.glob('post*.py')):
        p = load(path)
        for key in REQUIRED:
            if key not in p or not p[key]:
                errors.append(f'{path.name}: {key} 가 없습니다')
        if p.get('id') in seen:
            errors.append(f'id 중복: {p.get("id")}')
        seen.add(p.get('id'))
        if path.stem != f'post{p.get("id", 0):02d}':
            errors.append(f'{path.name}: 파일명과 id({p.get("id")})가 다릅니다')
        if len(p.get('content', '')) < MIN_CONTENT:
            msg = f'id={p.get("id")} 본문이 {len(p.get("content", ""))}자로 너무 짧습니다(최소 {MIN_CONTENT}자)'
            if p.get('id') in PENDING_REWRITE:
                print(f'[경고] {msg} — 보강 대기', file=sys.stderr)
            else:
                errors.append(msg)
        posts.append(p)

    if errors:
        print('\n'.join(errors), file=sys.stderr)
        return 1

    # 기존 posts.json 과 같은 id 순서를 유지한다. 홈의 '최근 글'이 앞의 3편을 쓴다.
    posts.sort(key=lambda p: p['id'])
    OUT.write_text(json.dumps(posts, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

    total = sum(len(p['content']) for p in posts)
    print(f'{len(posts)}편, 본문 합계 {total:,}자, 평균 {total // len(posts):,}자')
    for p in sorted(posts, key=lambda p: p['id']):
        print(f"  {p['id']:>2}. [{p['category']}] {p['title'][:36]} — {len(p['content']):,}자")
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
