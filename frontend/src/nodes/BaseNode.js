// BaseNode.js

import { useState, useEffect } from 'react';
import { Handle, Position } from 'reactflow';
import { useStore } from '../store';

export const BaseNode = ({ id, data = {}, title = 'Node', inputs = [], outputs = [], fields = [], children, style = {} }) => {
  const updateNodeField = useStore((s) => s.updateNodeField);

  const initial = {};
  fields.forEach((f) => {
    initial[f.key] = data?.[f.key] ?? (f.default ?? '');
  });

  const [values, setValues] = useState(initial);

  useEffect(() => {
    // sync to store whenever values change
    Object.keys(values).forEach((k) => updateNodeField(id, k, values[k]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onFieldChange = (key, value) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      updateNodeField(id, key, value);
      return next;
    });
  };

  const renderHandles = (list, type) => {
    if (!list || list.length === 0) return null;
    return list.map((h, idx) => {
      const top = `${((idx + 1) / (list.length + 1)) * 100}%`;
      return (
        <Handle
          key={`${type}-${h.key || h.idSuffix}-${idx}`}
          type={type === 'input' ? 'target' : 'source'}
          position={type === 'input' ? Position.Left : Position.Right}
          id={`${id}-${h.key || h.idSuffix}`}
          style={{ top }}
          className={`react-flow__handle-${type === 'input' ? 'left' : 'right'}`}
        />
      );
    });
  };

  return (
    <div className="node-card" style={style}>
      {renderHandles(inputs, 'input')}
      <div className="node-content">
        <div className="node-title">{title}</div>

        <div className="node-fields">
          {fields.map((f) => (
            <div key={f.key} className="node-field">
              <label className="node-field-label">{f.label || f.key}:</label>
              {f.type === 'select' ? (
                <select className="node-input" value={values[f.key]} onChange={(e) => onFieldChange(f.key, e.target.value)}>
                  {(f.options || []).map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <input
                  className="node-input"
                  type="text"
                  value={values[f.key]}
                  onChange={(e) => onFieldChange(f.key, e.target.value)}
                />
              )}
            </div>
          ))}
        </div>

        {children ? <div className="node-note">{children}</div> : null}
      </div>

      {renderHandles(outputs, 'output')}
    </div>
  );
};
