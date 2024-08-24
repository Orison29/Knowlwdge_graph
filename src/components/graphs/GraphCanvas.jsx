import React, { useCallback, useMemo } from "react";
import { Box, Button } from "@mui/material";
import { styled, useTheme } from "@mui/material/styles"; // Import MUI theme
import AppTheme from "../../theme/AppTheme";
import {GraphBackground} from "./GraphCustomStyles";
import GenericNode from "./GenericNode";
import { ReactFlowProvider, ReactFlow, Background } from "reactflow";
import CustomEdge from "./CustomEdge";





export default function GraphCanvas({ nodes, edges, onDrop, onDragOver, onNodesChange, handleDeleteNode, onConnect, isValidConnection, onNodeDoubleClick}) {
  const theme = useTheme(); // Get theme

  const nodeTypes = useMemo(
    () => ({
      custom: GenericNode, // Key matches the node type in the nodes array
    }),
    []
  );

  const edgeTypes = useMemo(
    () => ({ custom: CustomEdge }),[]);

  return (
    <AppTheme>
        <GraphBackground>
        <ReactFlowProvider>
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodesChange={onNodesChange}
            nodesDraggable={true}
            style={{ width: "100%", height: "100%" }}
            connectionMode="loose"
            handleDeleteNode={handleDeleteNode}
            isValidConnection={isValidConnection}
            onConnect={onConnect}
            onNodeDoubleClick={onNodeDoubleClick}
            nodeTypes={nodeTypes}
            edgeTypes={edgeTypes}
          >
            <Background variant="dots" gap={16} size={1} color="#ccc" />
          </ReactFlow>
        </ReactFlowProvider>
      </GraphBackground>
    </AppTheme>
  );
}
