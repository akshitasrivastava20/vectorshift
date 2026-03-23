// textNode.js

import { useState, useEffect, useMemo, useRef } from 'react';
import { useStore } from '../store';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);
  const initialText = data?.text ?? '{{input}}';
  const [currText, setCurrText] = useState(initialText);

  // parse variables of the form {{variableName}}
  const vars = useMemo(() => {
    const re = /\{\{\s*([A-Za-z_$][A-Za-z0-9_$]*)\s*\}\}/g;
    const found = new Set();
    let m;
    while ((m = re.exec(currText)) !== null) {
      found.add(m[1]);
    }
    return Array.from(found);
  }, [currText]);

  // sync to store whenever text or vars change
  useEffect(() => {
    updateNodeField(id, 'text', currText);
    updateNodeField(id, 'variables', vars);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currText, vars]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const metrics = useMemo(() => {
    const lines = currText.split('\n');
    const maxLineLength = lines.reduce((max, l) => Math.max(max, l.length), 0);
    const width = Math.min(420, Math.max(160, 18 * maxLineLength + 40));
    const rows = Math.min(8, Math.max(1, lines.length));
    return { width, rows };
  }, [currText]);

  // create left handles for vars
  const inputs = vars.map((v) => ({ key: v }));

  const taRef = useRef(null);

  // auto-resize textarea height to fit content
  useEffect(() => {
    const el = taRef.current;
    if (!el) return;
    el.style.height = 'auto';
    // add small offset for padding
    el.style.height = `${el.scrollHeight}px`;
  }, [currText]);

  return (
    <BaseNode id={id} data={data} title="Text" inputs={inputs} outputs={[{ key: 'output' }]} fields={[]} style={{ width: metrics.width }}>
      <div style={{ marginTop: 4 }}>
        <textarea
          className="node-textarea"
          value={currText}
          onChange={handleTextChange}
          ref={taRef}
          onPointerDown={(e) => e.stopPropagation()}
          onPointerUp={(e) => e.stopPropagation()}
          onClick={(e) => e.stopPropagation()}
          style={{ width: '100%', boxSizing: 'border-box', resize: 'none', overflow: 'hidden' }}
        />
      </div>
    </BaseNode>
  );
};
