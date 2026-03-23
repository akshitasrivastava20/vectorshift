// inputNode.js

import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  // compute sensible defaults using id/data
  const defaultName = data?.inputName || id.replace('customInput-', 'input_');

  const fields = [
    { key: 'inputName', label: 'Name', default: defaultName },
    { key: 'inputType', label: 'Type', default: data?.inputType || 'Text', type: 'select', options: ['Text', 'File'] },
  ];

  return (
    <BaseNode {...{ id, data }} title="Input" inputs={[]} outputs={[{ key: 'value' }]} fields={fields}>
      <div style={{ fontSize: 12 }}></div>
    </BaseNode>
  );
}
