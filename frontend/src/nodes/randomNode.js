// randomNode.js

import { BaseNode } from './BaseNode';

export const RandomNode = (props) => {
  return (
    <BaseNode
      {...props}
      title="Random"
      inputs={[]}
      outputs={[{ key: 'value' }]}
      fields={[{ key: 'min', label: 'Min', default: '0' }, { key: 'max', label: 'Max', default: '100' }]}
    >
      <div style={{ fontSize: 12 }}>Produces a random number between min and max on demand.</div>
    </BaseNode>
  );
};
