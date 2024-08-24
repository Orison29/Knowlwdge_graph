import React, { useCallback, useState, useMemo } from "react";
import { applyNodeChanges } from "reactflow";
import CssBaseline from "@mui/material/CssBaseline";
import { Box, Button } from "@mui/material";
import { useTheme } from "@mui/material/styles";

// Custom Theme & UI Components
import AppTheme from "../theme/AppTheme";
import SidebarHandler from "../components/sidebars/SidebarHandler";
import Sidebar from "../components/sidebars/SideBar";
import GraphCanvas from "../components/graphs/GraphCanvas";
import { TopRightControls, SubmitButtonContainer, SubmitButtonStyle } from "../components/graphs/GraphCustomStyles";

// Custom Hooks
import useFetchIoTData from "../hooks/useFetchIoTData";
import useUploadKnowledgeGraph from "../hooks/uploadKnowledgeGraph";

// Define Initial States
const initialNodes = [];
const initialEdges = [];

export default function SidebarFocusPage(props) {
  // Hooks and State Management
  const theme = useTheme();
  const { userData, things, loading } = useFetchIoTData();
  const uploadGraph = useUploadKnowledgeGraph();

  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [selectedNode, setSelectedNode] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // --- Node Management Handlers ---
  const onNodesChange = useCallback((changes) => {
    setNodes((nds) => applyNodeChanges(changes, nds));
  }, []);

  const onNodeDoubleClick = useCallback((event, node) => {
    setSelectedNode(node);
  }, []);

  const updateNodeData = (id, updatedData) => {
    setNodes((prevNodes) =>
      prevNodes.map((node) =>
        node.id === id ? { ...node, data: { ...node.data, ...updatedData } } : node
      )
    );
  };

  const onDeleteNode = useCallback((id) => {
    setNodes((prevNodes) => prevNodes.filter((node) => node.id !== id));
    setEdges((prevEdges) =>
      prevEdges.filter((edge) => edge.source !== id && edge.target !== id)
    );
  }, []);

  const addNodeType = (type) => {
    const newNode = {
      id: `${type}-${Date.now()}`,
      type: "custom",
      position: { x: Math.random() * 400, y: Math.random() * 300 },
      data: {
        label: type === "sensor" ? "New Sensor" : "New Actuator",
        type: type,
      },
    };
    setNodes((nds) => [...nds, newNode]);
  };

  // --- Edge Management Handlers ---
  const updateEdge = useCallback((id, updatedData) => {
    setEdges((prevEdges) =>
      prevEdges.map((edge) =>
        edge.id === id ? { ...edge, data: { ...edge.data, ...updatedData } } : edge
      )
    );
  }, []);

  const deleteEdge = useCallback((id) => {
    setEdges((prevEdges) => prevEdges.filter((edge) => edge.id !== id));
  }, []);

  const onConnect = useCallback(
    (params) => {
      setEdges((prevEdges) => [
        ...prevEdges,
        {
          id: `e-${params.source}-${params.target}-${Date.now()}`,
          type: "custom",
          ...params,
          data: {
            label: "New Edge",
            onEdgeUpdate: updateEdge,
            onDelete: deleteEdge,
          },
        },
      ]);
    },
    [updateEdge, deleteEdge]
  );

  // --- Drag and Drop Handlers ---
  const onDragStart = useCallback((event, thing) => {
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify({ id: thing.thingId, label: thing.thingName })
    );
    event.dataTransfer.effectAllowed = "move";
  }, []);

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback((event) => {
    event.preventDefault();
    const nodeData = JSON.parse(event.dataTransfer.getData("application/reactflow"));
    const bounds = event.target.getBoundingClientRect();
    const position = { x: event.clientX - bounds.left, y: event.clientY - bounds.top };

    const newNode = {
      id: `node-${Date.now()}`,
      type: "custom",
      position,
      data: { label: nodeData.label || "New Node", type: "thing" },
    };
    setNodes((prevNodes) => [...prevNodes, newNode]);
  }, []);

  // --- Graph Validation and Upload Handlers ---
  const isValidConnection = (connection) => {
    console.log("Checking Connection:", connection);
    return true;
  };

  const handleGraphUpload = async () => {
    if (!userData?.userId) {
      console.error("No user ID available");
      return;
    }

    try {
      setIsUploading(true);
      await uploadGraph(userData.userId, nodes, edges);
      console.log("Graph uploaded successfully");
    } catch (error) {
      console.error("Failed to upload graph:", error);
    } finally {
      setIsUploading(false);
    }
  };

  // --- Memoized Values ---
  const edgeWithLabels = useMemo(
    () =>
      edges.map((edge) => ({
        ...edge,
        label: edge.data?.label || "",
      })),
    [edges]
  );

  // --- Render Component ---
  return (
    <AppTheme {...props}>
      <CssBaseline />
      <Box
        sx={{
          display: "flex",
          height: "100vh",
          backgroundColor: theme.palette.background.default,
        }}
      >
        <Sidebar userData={userData} things={things} loading={loading} onDragStart={onDragStart} />
        {selectedNode && (
          <SidebarHandler
            node={selectedNode}
            onUpdate={updateNodeData}
            onClose={() => setSelectedNode(null)}
          />
        )}

        <Box
          sx={{
            flexGrow: 1,
            backgroundColor: theme.palette.grey[100],
            borderLeft: `1px solid ${theme.palette.divider}`,
            overflow: "hidden",
          }}
        >
          <GraphCanvas
            nodes={nodes.map((node) => ({
              ...node,
              data: { ...node.data, onDelete: () => onDeleteNode(node.id) },
            }))}
            edges={edgeWithLabels}
            onDrop={onDrop}
            onDragOver={onDragOver}
            onNodesChange={onNodesChange}
            onConnect={onConnect}
            isValidConnection={isValidConnection}
            onNodeDoubleClick={onNodeDoubleClick}
            addNode={addNodeType}
          />

          <TopRightControls>
            <Button variant="contained" color="primary" onClick={() => addNodeType("sensor")}>
              Add Sensor
            </Button>
            <Button variant="contained" color="secondary" onClick={() => addNodeType("actuator")}>
              Add Actuator
            </Button>
          </TopRightControls>
          <SubmitButtonContainer>
            <SubmitButtonStyle
              variant="outlined"
              onClick={handleGraphUpload}
              disabled={isUploading || !userData?.userId}
            >
              {isUploading ? "Saving..." : "Save Project"}
            </SubmitButtonStyle>
          </SubmitButtonContainer>
        </Box>
      </Box>
    </AppTheme>
  );
}