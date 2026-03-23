// transformNode.js

import { BaseNode } from './BaseNode';

export const TransformNode = (props) => {
  return (
    <BaseNode
      {...props}
      title="Transform"
      inputs={[{ key: 'in' }]}
      outputs={[{ key: 'out' }]}
      fields={[{ key: 'script', label: 'Script', default: '', type: 'text' }]}
    >
      <div style={{ fontSize: 12 }}>Apply a lightweight transform script to the incoming value.</div>
    </BaseNode>
  );
};
