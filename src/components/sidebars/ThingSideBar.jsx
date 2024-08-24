import React, { useState } from "react";
import { useTheme } from "@mui/material/styles";
import { Box, IconButton } from "@mui/material";
import Typography from "@mui/material/Typography";
import { 
  FuturisticDrawer, 
  ModernTitle, 
  ModernTextField, 
  ModernButton, 
  CloseIconStyled 
} from "./CustomSidebarComponents";

const ThingsPropertyBar = ({ node, onClose, onUpdate }) => {
  const theme = useTheme();
  
  const [deviceName, setDeviceName] = useState(node.data.label || "Zeus-Script-Simulator");
  const [deviceDescription, setDeviceDescription] = useState(node.data.description || "");
  const [documentation, setDocumentation] = useState(node.data.documentation || null);
  const [documentationFileName, setDocumentationFileName] = useState(node.data.documentationFileName || "");

  // Handle input changes
  const handleNameChange = (e) => setDeviceName(e.target.value);
  const handleDescriptionChange = (e) => setDeviceDescription(e.target.value);

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file){
      setDocumentation(file);
      setDocumentationFileName(file.name);
    }
  };

  // Remove uploaded file
  const handleRemoveFile = () => {
    setDocumentation(null);
    setDocumentationFileName("");
  };

  // Save changes and update parent component
  const handleSave = () => {
    const updatedData = {
      label: deviceName,
      description: deviceDescription,
      documentation: documentation,      // Changed from documentationFile
      documentationFileName: documentationFileName,
    };
    onUpdate(node.id, updatedData);
    console.log("Saved Changes:", node.id, updatedData.documentationFileName);
    onClose();
  };
  return (
    <FuturisticDrawer anchor="right" open={Boolean(node)} onClose={onClose}>
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        height: '100%',
        gap: 3 
      }}>
        {/* Header */}
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: 2 
        }}>
          <ModernTitle variant="h5">Configure Device</ModernTitle>
          <IconButton 
            onClick={onClose} 
            sx={{ 
              color: 'white',
              '&:hover': { backgroundColor: 'rgba(255, 255, 255, 0.1)' }
            }}
          >
            <CloseIconStyled />
          </IconButton>
        </Box>

        {/* Device Name Field */}
        <ModernTextField
          label="Device Name"
          variant="outlined"
          fullWidth
          value={deviceName}
          onChange={handleNameChange}
        />

        {/* Device Description Field */}
        <ModernTextField
          label="Device Description"
          variant="outlined"
          multiline
          rows={4}
          fullWidth
          value={deviceDescription}
          onChange={handleDescriptionChange}
        />

        {/* Upload File */}
        <ModernButton
          variant="outlined"
          component="label"
          fullWidth
          sx={{ mt: 2 }}
        >
          Upload Documentation
          <input type="file" hidden onChange={handleFileUpload} />
        </ModernButton>

        {/* Show Uploaded File + Remove Button */}
        {documentation && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
            <Typography 
              variant="body2" 
              sx={{ 
                color: 'rgba(255, 255, 255, 0.7)',
                fontStyle: 'italic',
                flexGrow: 1
              }}
            >
              Uploaded: {documentation.name}
            </Typography>
            <IconButton 
              onClick={handleRemoveFile} 
              sx={{ color: theme.palette.error.light, ml: 2 }}
            >
              ❌
            </IconButton>
          </Box>
        )}

        {/* Action Buttons */}
        <Box sx={{ 
          mt: 'auto', 
          display: 'flex', 
          gap: 2,
          justifyContent: 'flex-end' 
        }}>
          <ModernButton onClick={onClose} sx={{ borderColor: 'rgba(255, 255, 255, 0.3)' }}>
            Cancel
          </ModernButton>
          <ModernButton
            onClick={handleSave}
            sx={{ 
              borderColor: 'rgba(0, 255, 255, 0.5)',
              '&:hover': { borderColor: 'rgba(0, 255, 255, 0.7)' },
            }}
          >
            Save Changes
          </ModernButton>
        </Box>
      </Box>
    </FuturisticDrawer>
  );
};

export default ThingsPropertyBar;
