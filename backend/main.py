from fastapi import FastAPI, Body
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow requests from frontend during development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
def parse_pipeline(payload: dict = Body(...)):
    nodes = payload.get('nodes', []) or []
    edges = payload.get('edges', []) or []

    # normalize node ids
    node_ids = set()
    for n in nodes:
        if isinstance(n, dict) and 'id' in n:
            node_ids.add(n['id'])

    # build adjacency and indegree
    adj = {nid: [] for nid in node_ids}
    indegree = {nid: 0 for nid in node_ids}

    for e in edges:
        src = e.get('source') if isinstance(e, dict) else None
        tgt = e.get('target') if isinstance(e, dict) else None
        if not src or not tgt:
            continue
        # only consider edges between known nodes
        if src not in adj:
            adj.setdefault(src, [])
            indegree.setdefault(src, 0)
            node_ids.add(src)
        if tgt not in adj:
            adj.setdefault(tgt, [])
            indegree.setdefault(tgt, 0)
            node_ids.add(tgt)
        adj[src].append(tgt)
        indegree[tgt] = indegree.get(tgt, 0) + 1

    # Kahn's algorithm for DAG check
    from collections import deque
    q = deque([n for n, d in indegree.items() if d == 0])
    visited = 0
    while q:
        u = q.popleft()
        visited += 1
        for v in adj.get(u, []):
            indegree[v] -= 1
            if indegree[v] == 0:
                q.append(v)

    total_nodes = len(node_ids)
    is_dag = visited == total_nodes

    return {'num_nodes': total_nodes, 'num_edges': len(edges), 'is_dag': is_dag}