// ui.js
// Displays the drag-and-drop UI
// --------------------------------------------------

import { useState, useRef, useCallback, useEffect } from 'react';
import ReactFlow, { Controls, Background, MiniMap } from 'reactflow';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';
import { InputNode } from './nodes/inputNode';
import { LLMNode } from './nodes/llmNode';
import { OutputNode } from './nodes/outputNode';
import { TextNode } from './nodes/textNode';
import { DelayNode } from './nodes/delayNode';
import { TransformNode } from './nodes/transformNode';
import { LoggerNode } from './nodes/loggerNode';
import { RandomNode } from './nodes/randomNode';
// toolbar is rendered by App at the top; do not render it here to avoid duplication

import 'reactflow/dist/style.css';

const gridSize = 20;
const proOptions = { hideAttribution: true };
const nodeTypes = {
  customInput: InputNode,
  llm: LLMNode,
  customOutput: OutputNode,
  text: TextNode,
  delay: DelayNode,
  transform: TransformNode,
  logger: LoggerNode,
  random: RandomNode,
};

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
     const reactFlowWrapper = useRef(null);
     const [reactFlowInstance, setReactFlowInstance] = useState(null);
     const {
       nodes,
       edges,
       getNodeID,
       addNode,
       onNodesChange,
       onEdgesChange,
       onConnect
     } = useStore(selector, shallow);
     const removeNodes = useStore((s) => s.removeNodes);
 
     const getInitNodeData = (nodeID, type) => {
       let nodeData = { id: nodeID, nodeType: `${type}` };
       return nodeData;
     }

     const onDrop = useCallback(
         (event) => {
           event.preventDefault();

           const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
           if (event?.dataTransfer?.getData('application/reactflow')) {
             const appData = JSON.parse(event.dataTransfer.getData('application/reactflow'));
             const type = appData?.nodeType;
       
             // check if the dropped element is valid
             if (typeof type === 'undefined' || !type) {
               return;
             }
       
             const position = reactFlowInstance.project({
               x: event.clientX - reactFlowBounds.left,
               y: event.clientY - reactFlowBounds.top,
             });

             const nodeID = getNodeID(type);
             const newNode = {
               id: nodeID,
               type,
               position,
               data: getInitNodeData(nodeID, type),
             };
       
             addNode(newNode);
           }
         },
         [reactFlowInstance, addNode, getNodeID]
     );

     const onDragOver = useCallback((event) => {
         event.preventDefault();
         event.dataTransfer.dropEffect = 'move';
     }, []);

    // handle delete key to remove selected nodes using selected flag on nodes
    const handleKeyDown = useCallback((e) => {
      if (e.key === 'Delete') {
        const idsToRemove = nodes.filter((n) => n.selected).map((n) => n.id);
        if (idsToRemove.length) removeNodes(idsToRemove);
      }
    }, [nodes, removeNodes]);

    useEffect(() => {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }, [handleKeyDown]);
 
     return (
         <div ref={reactFlowWrapper} className="pipeline-wrapper" style={{width: '100%', height: '80vh'}}>
             <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  onNodesChange={onNodesChange}
                  onEdgesChange={onEdgesChange}
                  onConnect={onConnect}
                  onDrop={onDrop}
                  onDragOver={onDragOver}
                  onInit={setReactFlowInstance}
                  nodeTypes={nodeTypes}
                  proOptions={proOptions}
                  snapGrid={[gridSize, gridSize]}
                  connectionLineType='smoothstep'
              >
                  <Background color="#2b3646" gap={gridSize} />
                  <Controls />
                  <MiniMap />
              </ReactFlow>
         </div>
      )
 }
