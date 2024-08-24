import { styled } from "@mui/material/styles";
import { Handle } from "reactflow";
import { Box } from "@mui/material";
import { Button } from "@mui/material";

export const ButtonsMenu = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(2),
  right: theme.spacing(2),
  display: "flex",
  gap: theme.spacing(1),
}));


export const ThingHandle = styled(Handle)(({ theme }) => ({
  background: theme.palette.primary.dark,
  borderRadius: "50%",
  width: "8px",
  height: "8px",
}));


export const SensorHandle = styled(Handle)(({ theme }) => ({
  background: theme.palette.primary.dark,
  borderRadius: "50%",
  width: "8px",
  height: "8px",
}));


export const ActuatorHandle = styled(Handle)(({ theme }) => ({
  background: theme.palette.primary.dark,
  borderRadius: "50%",
  width: "8px",
  height: "8px",
}));


export const GraphBackground = styled(Box)(({ theme }) => ({
  minHeight: "100vh",
  height: "100vh",
  width: "75%",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  backgroundColor: theme.palette.background.paper, // Theme-based background
  borderLeft: `1px solid ${theme.palette.divider}`, // Use theme divider color
}));


export const TopRightControls = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: theme.spacing(2),
  left: theme.spacing(2),
  display: "flex",
  gap: theme.spacing(1),
}));


export const SubmitButtonContainer= styled(Box)(({ theme }) => ({
  position: "absolute",
  bottom: theme.spacing(2),
  left: "35%",
  transform: "translateX(-45%)",
  display: "flex",
  justifyContent: "center",
  width: "100%",
  gap: theme.spacing(1),
}));

export const SubmitButtonStyle = styled(Button)(({theme}) => ({
  backgroundColor: theme.palette.primary.main,
  width:"30%",
  color: theme.palette.primary.contrastText,
  "&:hover": {
    backgroundColor: theme.palette.primary.dark,
  },
}));

