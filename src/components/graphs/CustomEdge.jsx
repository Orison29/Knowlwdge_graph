import React, { useState } from "react";
import { BaseEdge, EdgeLabelRenderer, getBezierPath } from "reactflow";
import {
  Box,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Typography,
  useTheme,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import CloseIcon from "@mui/icons-material/Close";

export default function CustomEdge({ id, sourceX, sourceY, targetX, targetY, data }) {
  const theme = useTheme();
  const [openDialog, setOpenDialog] = useState(false);
  const [newLabel, setNewLabel] = useState(data?.label || "");

  // Use React Flow's getBezierPath to draw the edge and get the default label position.
  const [edgePath, labelX, labelY] = getBezierPath({ sourceX, sourceY, targetX, targetY });

  // Instead of computing a custom tangent from control points,
  // simply use the angle of the straight line connecting source and target.
  const computedAngle = Math.atan2(targetY - sourceY, targetX - sourceX) * (180 / Math.PI);
  // If the computed angle is “upside down” (beyond ±90°), counter-rotate the inner content by 180°.
  const innerRotation = computedAngle > 90 || computedAngle < -90 ? 180 : 0;

  // --- Handlers for Dialog and Edge Updates ---
  const handleOpenDialog = (e) => {
    e.stopPropagation();
    setOpenDialog(true);
  };

  const handleCloseDialog = (e) => {
    if (e) e.stopPropagation();
    setOpenDialog(false);
  };

  const handleLabelChange = (e) => {
    setNewLabel(e.target.value);
  };

  const handleSaveLabel = (e) => {
    e.stopPropagation();
    if (data.onEdgeUpdate) {
      data.onEdgeUpdate(id, { label: newLabel });
    }
    setOpenDialog(false);
  };

  const handleDeleteEdge = (e) => {
    e.stopPropagation();
    if (data.onDelete) {
      data.onDelete(id);
    }
    setOpenDialog(false);
  };

  return (
    <>
      {/* Draw the edge line */}
      <BaseEdge path={edgePath} id={id} />

      {/* Render the label at the position provided by getBezierPath */}
      <EdgeLabelRenderer>
        <Box
          sx={{
            position: "absolute",
            pointerEvents: "all",
            // Position at the computed label coordinates.
            // The additional translate(-50%, -150%) shifts the label upward so it sits above the edge.
            transform: `translate(${labelX}px, ${labelY}px) translate(-50%, -150%) rotate(${computedAngle}deg)`,
          }}
        >
          <Box
            onClick={handleOpenDialog}
            sx={{
              background: theme.palette.background.paper,
              border: `1px solid ${theme.palette.divider}`,
              borderRadius: theme.shape.borderRadius,
              padding: theme.spacing(0.5, 1),
              boxShadow: theme.shadows[2],
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              pointerEvents: "all",
              // Counter-rotate inner content so that text stays horizontal.
              transform: innerRotation ? `rotate(${innerRotation}deg)` : "none",
            }}
          >
            <Typography variant="body2" color="textPrimary">
              {data.label || "Edge Label"}
            </Typography>
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenDialog(e);
              }}
              sx={{ ml: 0.5 }}
            >
              <EditIcon fontSize="small" color="primary" />
            </IconButton>
          </Box>
        </Box>
      </EdgeLabelRenderer>

      {/* Dialog for editing or deleting the edge */}
      <Dialog open={openDialog} onClose={handleCloseDialog} fullWidth maxWidth="sm">
        <DialogTitle sx={{ m: 0, p: 2 }}>
          Edit Edge
          <IconButton
            aria-label="close"
            onClick={handleCloseDialog}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          <Typography variant="subtitle1" gutterBottom>
            Current Label:
          </Typography>
          <TextField
            fullWidth
            variant="outlined"
            value={newLabel}
            onChange={handleLabelChange}
            placeholder="Enter edge label"
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDialog} variant="outlined">
            Cancel
          </Button>
          <Button onClick={handleDeleteEdge} variant="contained" color="error">
            Delete Edge
          </Button>
          <Button onClick={handleSaveLabel} variant="contained" color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
