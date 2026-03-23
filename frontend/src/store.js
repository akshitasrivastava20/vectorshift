// store.js

import { create } from "zustand";
import {
    addEdge,
    applyNodeChanges,
    applyEdgeChanges,
    MarkerType,
  } from 'reactflow';

export const useStore = create((set, get) => ({
    nodes: [],
    edges: [],
    getNodeID: (type) => {
        const newIDs = {...get().nodeIDs};
        if (newIDs[type] === undefined) {
            newIDs[type] = 0;
        }
        newIDs[type] += 1;
        set({nodeIDs: newIDs});
        return `${type}-${newIDs[type]}`;
    },
    addNode: (node) => {
        set({
            nodes: [...get().nodes, node]
        });
    },
    removeNodes: (ids) => {
        set(({ nodes, edges }) => {
            const idSet = new Set(ids);
            const nextNodes = nodes.filter((n) => !idSet.has(n.id));
            const nextEdges = edges.filter((e) => !idSet.has(e.source) && !idSet.has(e.target));
            return { nodes: nextNodes, edges: nextEdges };
        });
    },
    clearPipeline: () => {
        set({ nodes: [], edges: [], nodeIDs: {} });
    },
    importPipeline: (payload) => {
        // payload: { nodes: [], edges: [] }
        set({ nodes: payload.nodes || [], edges: payload.edges || [] });
    },
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges),
      });
    },
    onConnect: (connection) => {
      set(({ nodes, edges }) => {
        // only allow connection if source and target nodes exist
        const srcExists = nodes.some(n => n.id === connection.source);
        const tgtExists = nodes.some(n => n.id === connection.target);
        if (!srcExists || !tgtExists) return { edges };

        // prevent duplicate identical edges
        const exists = edges.some(e => e.source === connection.source && e.target === connection.target && e.sourceHandle === connection.sourceHandle && e.targetHandle === connection.targetHandle);
        if (exists) return { edges };

        const newEdge = {...connection, type: 'smoothstep', animated: true, markerEnd: {type: MarkerType.Arrow, height: '20px', width: '20px'}};
        return { edges: addEdge(newEdge, edges) };
      });
    },
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            node.data = { ...node.data, [fieldName]: fieldValue };
          }
  
          return node;
        }),
      });
    },
  }));
