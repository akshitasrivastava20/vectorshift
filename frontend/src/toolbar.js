// toolbar.js

import { DraggableNode } from './draggableNode';
import { Card } from './components/shadcn/Card';
import { ShadButton } from './components/shadcn/Button';
import { useStore } from './store';
import { useCallback } from 'react';

const defaultCenterPosition = { x: 400, y: 200 };

export const PipelineToolbar = () => {
    const addNode = useStore((s) => s.addNode);
    const getNodeID = useStore((s) => s.getNodeID);
    const clearPipeline = useStore((s) => s.clearPipeline);
    const importPipeline = useStore((s) => s.importPipeline);

    const addNodeAtCenter = useCallback((type) => {
        const id = getNodeID(type);
        addNode({ id, type, position: defaultCenterPosition, data: { id, nodeType: type } });
    }, [addNode, getNodeID]);

    const onImportFile = useCallback((e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = (ev) => {
            try {
                const parsed = JSON.parse(ev.target.result);
                importPipeline(parsed);
            } catch (err) {
                alert('Failed to import pipeline: ' + err.message);
            }
        };
        reader.readAsText(file);
    }, [importPipeline]);

    return (
        <Card className="flex items-center justify-between">
            <div className="flex items-center gap-4">
                <div className="text-white font-semibold">Nodes</div>
                <div className="toolbar-items">
                    <div onClick={() => addNodeAtCenter('customInput')}><DraggableNode type='customInput' label='Input' /></div>
                    <div onClick={() => addNodeAtCenter('llm')}><DraggableNode type='llm' label='LLM' /></div>
                    <div onClick={() => addNodeAtCenter('customOutput')}><DraggableNode type='customOutput' label='Output' /></div>
                    <div onClick={() => addNodeAtCenter('text')}><DraggableNode type='text' label='Text' /></div>
                    <div onClick={() => addNodeAtCenter('delay')}><DraggableNode type='delay' label='Delay' /></div>
                    <div onClick={() => addNodeAtCenter('transform')}><DraggableNode type='transform' label='Transform' /></div>
                    <div onClick={() => addNodeAtCenter('logger')}><DraggableNode type='logger' label='Logger' /></div>
                    <div onClick={() => addNodeAtCenter('random')}><DraggableNode type='random' label='Random' /></div>
                    <div onClick={() => addNodeAtCenter('echo')}><DraggableNode type='echo' label='Echo' /></div>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <ShadButton variant="ghost" onClick={() => { clearPipeline(); }}>New</ShadButton>
                <label className="inline-block">
                    <input type="file" accept="application/json" onChange={onImportFile} style={{ display: 'none' }} />
                    <ShadButton variant="ghost">Import</ShadButton>
                </label>
            </div>
        </Card>
    );
};
