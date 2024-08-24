import React, { useState, useEffect } from "react";
import { useTheme } from "@mui/material/styles";
import { Paper, Typography } from "@mui/material";
import { Handle, Position, useUpdateNodeInternals } from "reactflow"; // Used for managing React Flow nodes
import NodeMenu from "../menus/ThingsMenu"; // Context menu for node actions
import {ThingHandle} from "./GraphCustomStyles"; // Custom-styled handles for the node

/**
 * ThingNode Component
 * 
 * Represents a draggable node in a React Flow graph. This node can have 
 * dynamically added connection handles and provides a context menu for actions 
 * like editing, deleting, or adding edges.
 * 
 * @param {Object} props - Component properties
 * @param {Object} props.data - Node-specific data (e.g., label, handles)
 * @param {string} props.id - Unique identifier for the node
 */
const GenericNode = ({ data = {}, id }) => {
  const theme = useTheme(); // Access Material-UI theme for styling

  // State to manage the node's context menu anchor
  const [menuAnchor, setMenuAnchor] = useState(null);

  // State to store connection handles; ensures they persist between renders
  const [handles, setHandles] = useState(data.handles || []);

  // React Flow utility function to update node internals when handles change
  const updateNodeInternals = useUpdateNodeInternals();

  useEffect(() => {
    // Persist handles in `data.handles` to prevent loss on re-render
    data.handles = handles;
    updateNodeInternals(id);
  }, [handles, id, updateNodeInternals]);

  /**
   * Handles right-click (context menu) event on the node.
   * @param {MouseEvent} event - The right-click event
   */
  const handleContextMenu = (event) => {
    event.preventDefault();
    setMenuAnchor(event.currentTarget);
  };

  /**
   * Closes the context menu.
   */
  const handleMenuClose = () => {
    setMenuAnchor(null);
  };

  /**
   * Adds a new connection handle dynamically to the node.
   */
  const addNewHandle = () => {
    const newHandleId = `handle-${id}-${Date.now()}`; // Generate a unique handle ID

    setHandles((prevHandles) => {
      const newHandles = [
        ...prevHandles,
        { id: newHandleId, type: "target", position: Position.Right },
      ];

      // Persist new handles in `data.handles`
      data.handles = newHandles;
      
      return newHandles;
    });

    // Ensure React Flow updates to recognize the new handle
    setTimeout(() => updateNodeInternals(id), 0);
  };

  // Context menu options for the node
  const menuOptions = [
    { label: "Edit", onClick: () => console.log(`Editing ${data.label || "Unnamed Node"}`) },
    { label: "Delete", onClick: () => data.onDelete && data.onDelete(id) },
    { label: "Add Edge", onClick: addNewHandle },
  ];

  const nodeTypeStyles = {
    thing: theme.nodeTypeColors?.thing?.dark || "white", // Default to green
    sensor: theme.nodeTypeColors?.sensor?.dark || "#FF9800", // Default to orange
    actuator: theme.nodeTypeColors?.actuator?.dark || "#2196F3", // Default to blue
  };

  const backgroundColor = nodeTypeStyles[data.type] || "#ddd"
  return (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        borderRadius: theme.shape.borderRadius,
        backgroundColor: backgroundColor,
        border: `1px solid ${theme.palette.divider}`,
        color: theme.palette.text.primary,
        fontFamily: theme.typography.fontFamily,
        fontSize: theme.typography.body1.fontSize,
        textAlign: "center",
        cursor: "pointer",
        transition: theme.transitions.create(["transform", "box-shadow"], {
          duration: theme.transitions.duration.short,
        }),
        "&:hover": {
          boxShadow: theme.shadows[6],
          transform: "translateY(-2px)",
        },
      }}
      onContextMenu={handleContextMenu} // Attach context menu handler
    >
      <Typography variant="body1">{data.label || "Unnamed Node"}</Typography>

      {/* Default connection handles */}
      <ThingHandle type="target" position={Position.Top} id={`top-handle-${id}-1`} />
      <ThingHandle type="source" position={Position.Top} id={`top-handle-${id}-2`} />

      {/* Dynamically added handles */}
      {handles.map((handle) => (
        <React.Fragment key={handle.id}>
          <ThingHandle type="target" position={Position.Bottom} id={`${handle.id}-1`} />
          <ThingHandle type="source" position={Position.Bottom} id={`${handle.id}-2`} />
        </React.Fragment>
      ))}

      {/* Context menu for node actions */}
      <NodeMenu anchorEl={menuAnchor} open={Boolean(menuAnchor)} onClose={handleMenuClose} options={menuOptions} />
    </Paper>
  );
};

export default GenericNode;
