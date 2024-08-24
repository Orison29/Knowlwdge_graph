import React from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { useTheme } from "@mui/material/styles";

const NodeMenu = ({ anchorEl, open, onClose, options }) => {
  const theme = useTheme(); // Access the global theme

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "center",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "center",
      }}
      sx={{
        "& .MuiPaper-root": {
          backgroundColor: theme.palette.background.paper, // Dynamic theme-based background
          color: theme.palette.text.primary, // Theme-based text color
          boxShadow: theme.shadows[4], // Use MUI's shadow system
          borderRadius: theme.shape.borderRadiusMenu, // Consistent border radius
          transition: theme.transitions.create(["box-shadow", "transform"], {
            duration: theme.transitions.duration.shortest,
          }),
          "&:hover": {
            boxShadow: theme.shadows[6], // Stronger shadow on hover
            transform: "scale(1.02)", // Slight scale effect
          },
        },
      }}
    >
      {options.map((option, index) => (
        <MenuItem
          key={index}
          onClick={() => {
            if (option.onClick) option.onClick();
            onClose();
          }}
          sx={{
            px: theme.spacing(2), // Theme-based padding
            py: theme.spacing(1), // Theme-based spacing for better touch area
            "&:hover": { 
              backgroundColor: theme.palette.action.hover, // Theme hover effect
              transition: theme.transitions.create("background-color", {
                duration: theme.transitions.duration.shortest,
              }),
            },
          }}
        >
          {option.label}
        </MenuItem>
      ))}
    </Menu>
  );
};

export default NodeMenu;
