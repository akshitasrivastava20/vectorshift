// llmNode.js

import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const inputs = [ { key: 'system', idSuffix: 'system' }, { key: 'prompt', idSuffix: 'prompt' } ];
  const outputs = [ { key: 'response' } ];

  return (
    <BaseNode {...{ id, data }} title="LLM" inputs={inputs} outputs={outputs} fields={[]}>
      <div style={{ fontSize: 12 }}>This is a LLM.</div>
    </BaseNode>
  );
}
