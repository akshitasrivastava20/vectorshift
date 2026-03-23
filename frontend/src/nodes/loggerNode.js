// loggerNode.js

import { BaseNode } from './BaseNode';

export const LoggerNode = (props) => {
  return (
    <BaseNode
      {...props}
      title="Logger"
      inputs={[{ key: 'in' }]}
      outputs={[]}
      fields={[]}
    >
      <div style={{ fontSize: 12 }}>Logs the incoming value to the console.</div>
    </BaseNode>
  );
};
