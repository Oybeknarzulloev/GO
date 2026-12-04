"""Test savollari va masalalarni tools/tasks_data.py dan assets/tasks/*.json ga yig'adi.
Işga tuşiriş: python tools/build_tasks.py
"""
import json, hashlib, random, os, sys
sys.path.insert(0, os.path.dirname(__file__))
from ortho import compact
from tasks_data import T
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'tasks')
os.makedirs(OUT, exist_ok=True)
C = lambda s: compact(s)
for slug, d in T.items():
    rnd = random.Random(slug)
    mcq = []
    for i, (q, opts) in enumerate(d['mcq']):
        q = C(q); opts = [C(o) for o in opts]
        k = hashlib.sha256(f'{slug}|{i}|{opts[0]}'.encode()).hexdigest()[:16]
        o2 = opts[:]; rnd.shuffle(o2)
        mcq.append({'q': q, 'o': o2, 'k': k})
    prob = []
    for (text, unit, expr, params, tol, sim) in d['prob']:
        P = {}
        for name, spec in params.items():
            if isinstance(spec, tuple):
                P[name] = {'list': spec[1]}
            else:
                P[name] = {'min': spec[0], 'max': spec[1], 'step': spec[2]}
        prob.append({'t': C(text), 'u': C(unit), 'f': expr, 'p': P, 'tol': tol, 'sim': sim})
    json.dump({'slug': slug, 'mcq': mcq, 'prob': prob}, open(f'{OUT}/{slug}.json', 'w', encoding='utf8'), ensure_ascii=False)
    print(slug, len(mcq), len(prob))
