// echoNode.js

import { BaseNode } from './BaseNode';

export const EchoNode = (props) => {
  return (
    <BaseNode
      {...props}
      title="Echo"
      inputs={[{ key: 'in' }]}
      outputs={[{ key: 'out' }]}
      fields={[{ key: 'prefix', label: 'Prefix', default: '' }]}
    >
      <div style={{ fontSize: 12 }}>Echoes the input value, optionally prefixing it.</div>
    </BaseNode>
  );
};
