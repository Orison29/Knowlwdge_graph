import { styled, keyframes } from "@mui/material/styles";
import { Drawer, Typography, TextField, Button, Box, ListItem, Divider, Select, InputLabel } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";

const pulseBackground = keyframes`
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
`;

export const FuturisticDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: 380,
    background: `linear-gradient(45deg, 
      ${theme.palette.primary.dark} 0%, 
      rgba(0, 24, 88, 0.95) 50%, 
      ${theme.palette.primary.dark} 100%)`,
    backgroundSize: '200% 200%',
    animation: `${pulseBackground} 15s ease infinite`,
    padding: theme.spacing(4),
    color: '#fff',
    borderLeft: '1px solid rgba(0, 255, 255, 0.3)',
  },
}));

export const ModernTitle = styled(Typography)(({ theme }) => ({
  color: '#fff',
  letterSpacing: '1px',
  fontWeight: 600,
}));


export const ModernTextField = styled(TextField)(({ theme }) => ({
    '& .MuiOutlinedInput-root': {
      backgroundColor: 'rgba(0, 0, 0, 0.2)', // Transparent black background
      boxSizing: 'border-box', // Fix box sizing
      padding: '0px', // Remove default padding
      display: 'flex',
      alignItems: 'flex-start', // Ensure text aligns to the top for textarea
      height: '100%', // Use full height for input/textarea
  
      '& fieldset': {
        borderColor: 'rgba(255, 255, 255, 0.2)', // Border color
      },
      '&:hover fieldset': {
        borderColor: 'rgba(255, 255, 255, 0.3)',
      },
      '&.Mui-focused fieldset': {
        borderColor: theme.palette.primary.light, // Border color on focus
      },
  
      '& input, & textarea': {
        color: '#fff', // White text
        padding: '12px 14px', // Adjust padding inside the box
        boxSizing: 'border-box', // Fix text position
      },
  
      '& textarea': {
        lineHeight: '1.5', // Proper spacing between lines
        minHeight: '100px', // Increase height for the textarea
        overflowY: 'auto', // Allow scrolling if necessary
        resize: 'none', // Disable resizing by the user
      },
    },
  
    '& .MuiInputLabel-root': {
      color: 'rgba(255, 255, 255, 0.7)', // Label color
      '&.Mui-focused': {
        color: theme.palette.primary.light, // Label color on focus
      },
    },
  }));
  

export const ModernButton = styled(Button)(({ theme }) => ({
  background: 'rgba(0, 255, 255, 0.1)',
  borderRadius: '4px',
  border: '1px solid rgba(0, 255, 255, 0.3)',
  color: '#fff',
  padding: '8px 16px',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: 'rgba(0, 255, 255, 0.2)',
    transform: 'translateY(-1px)',
  },
}));

export const CloseIconStyled = styled(CloseIcon)(({ theme }) => ({
  color: '#fff',
  transition: 'all 0.2s ease',
  '&:hover': { color: theme.palette.primary.light },
}));

export const SideBar = styled(Box)(({ theme }) => ({
    minHeight: "100vh",
    width: "25%",
    padding: theme.spacing(3),
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    position: "fixed",
    right: 0,
    top: 0,
    overflowY: "auto",
    background: `linear-gradient(135deg, ${theme.palette.grey[900]} 0%, ${theme.palette.primary.dark} 100%)`, // Darker gradient
    boxShadow: "0px 4px 30px rgba(0, 0, 0, 0.7)", // Stronger shadow
    color: theme.palette.primary.contrastText,
    borderLeft: `1px solid ${theme.palette.primary.light}`,
  }));
  
  // Styled List Item with Enhanced Hover Effects
  export const StyledListItem = styled(ListItem)(({ theme }) => ({
    borderBottom: "1px solid rgba(255, 255, 255, 0.2)", // Softer border
    padding: "1rem",
    cursor: "pointer",
    "&:hover": {
      backgroundColor: "rgba(255, 255, 255, 0.15)", // Subtle hover effect
      transform: "scale(1.03)", // Slightly larger hover scaling
      transition: "all 0.3s ease",
    },
  }));
  
  // Styled Divider
  export const StyledDivider = styled(Divider)(({ theme }) => ({
    width: "100%",
    marginY: theme.spacing(2),
    backgroundColor: "rgba(255, 255, 255, 0.3)", // Dimmer divider
  }));

  
  export const ModernSelect = styled(Select)(({ theme }) => ({
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
    color: '#fff',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: 'rgba(255, 255, 255, 0.3)',
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: theme.palette.primary.light,
    },
    '& .MuiSelect-icon': {
      color: 'rgba(255, 255, 255, 0.7)',
    },
  }));
  
  // Styled InputLabel to match the theme
  export const ModernInputLabel = styled(InputLabel)(({ theme }) => ({
    color: 'rgba(255, 255, 255, 0.7)',
    '&.Mui-focused': {
      color: theme.palette.primary.light,
    },
  }));


