// submit.js

import { useCallback } from 'react';
import { useStore } from './store';

export const SubmitButton = () => {
    const nodes = useStore((s) => s.nodes);
    const edges = useStore((s) => s.edges);

    const handleSubmit = useCallback(async () => {
        try {
            const resp = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ nodes, edges }),
            });
            if (!resp.ok) throw new Error('Network error');
            const data = await resp.json();
            alert(`Pipeline parsed:\nNodes: ${data.num_nodes}\nEdges: ${data.num_edges}\nIs DAG: ${data.is_dag}`);
        } catch (err) {
            alert('Failed to submit pipeline: ' + err.message);
        }
    }, [nodes, edges]);

    return (
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <button className="button" onClick={handleSubmit}>Submit</button>
        </div>
    );
}
