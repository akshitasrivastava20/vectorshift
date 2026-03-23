// delayNode.js

import { BaseNode } from './BaseNode';

export const DelayNode = (props) => {
  return (
    <BaseNode
      {...props}
      title="Delay"
      inputs={[{ key: 'in' }]}
      outputs={[{ key: 'out' }]}
      fields={[{ key: 'ms', label: 'ms', default: '500', type: 'text' }]}
    >
      <div style={{ fontSize: 12 }}>Delays the incoming signal by the configured milliseconds.</div>
    </BaseNode>
  );
};
