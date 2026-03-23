// outputNode.js

import { BaseNode } from './BaseNode';

export const OutputNode = ({ id, data }) => {
  const defaultName = data?.outputName || id.replace('customOutput-', 'output_');
  const fields = [
    { key: 'outputName', label: 'Name', default: defaultName },
    { key: 'outputType', label: 'Type', default: data?.outputType || 'Text', type: 'select', options: ['Text', 'Image'] },
  ];

  return (
    <BaseNode {...{ id, data }} title="Output" inputs={[{ key: 'value' }]} outputs={[]} fields={fields}>
    </BaseNode>
  );
}
