import React, { useState, useEffect } from 'react';
import { Box, FormControl, Stack, MenuItem } from '@mui/material';
import { 
  ModernTitle, 
  ModernTextField, 
  ModernButton, 
  StyledDivider,
  CloseIconStyled,
  ModernSelect,
  ModernInputLabel,
  SideBar
} from './CustomSidebarComponents';

// <-- Import your custom Timestream hook here:
import useFetchTimestreamData from '../../hooks/useFetchTimestreamData';

const DatabaseSidebar = ({ node, onUpdate, onClose }) => {
  // Initialize state from node data or default values
  const [formState, setFormState] = useState({
    deviceName: '',
    description: '',
    documentationFile: null,
    documentationFileName: '',
    database: '',
    table: '',
    measureValue: '',
    ...node.data // Spread existing node data if it exists
  });

  // Update local state when node data changes
  useEffect(() => {
    setFormState(prevState => ({
      ...prevState,
      ...node.data
    }));
  }, [node.data]);

  // Fetch timestream database and table information.
  const {
    databases,        // Array of database names
    tables,           // Array of table names for the selected database
    measureNames,     // Array of distinct measure values for the selected table
    loadingDatabases,
    loadingTables,
    loadingMeasures,
    error 
  } = useFetchTimestreamData(formState.database, formState.table);

  // Handle all form field changes
  const handleFieldChange = (field) => (event) => {
    const value = event.target.value;
    setFormState(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFormState(prev => ({
        ...prev,
        documentationFile: file,
        documentationFileName: file.name
      }));
    }
  };


  const handleSave = () => {
    onUpdate(node.id, {
      ...node.data,
      ...formState,
      label: formState.deviceName || node.data.label, // Update node label if device name changes
    });
    onClose();
  };

  const handleCancel = () => {
    // Reset form state to original node data
    setFormState({
      deviceName: '',
      description: '',
      documentationFile: null,
      database: '',
      table: '',
      measureValue: '',
      ...node.data
    });
    onClose();
  };

  // Optionally, handle error/loading states
  if (error) {
    return (
      <SideBar>
        <Box sx={{ p: 2, color: 'red' }}>{error}</Box>
      </SideBar>
    );
  }

  // You could optionally show a loading indicator (spinner, skeleton, etc.)
  // if the databases are loading, or show partial loading for tables/measures
  // For example, you can have placeholders in the dropdowns until data is fetched.

  return (
    <SideBar>
      {/* Header with close button */}
      <Box sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        mb: 3
      }}>
        <ModernTitle variant="h6">
          Database Configuration
        </ModernTitle>
        <CloseIconStyled onClick={handleCancel} />
      </Box>

      <StyledDivider />

      {/* Main Content */}
      <Stack spacing={3} sx={{ width: '100%', mt: 2 }}>
        {/* Device Name */}
        <ModernTextField
          variant="outlined"
          fullWidth
          label="Device Name"
          value={formState.deviceName || ''}
          onChange={handleFieldChange('deviceName')}
          InputLabelProps={{ shrink: true }}
        />

        {/* Description */}
        <ModernTextField
          fullWidth
          label="Description"
          multiline
          rows={4}
          value={formState.description || ''}
          onChange={handleFieldChange('description')}
        />

        {/* File Upload */}
        <Box>
          <input
            type="file"
            id="documentation-upload"
            style={{ display: 'none' }}
            onChange={handleFileChange}
            accept=".pdf,.doc,.docx"
          />
          <ModernButton
            component="label"
            variant="outlined"
            fullWidth
            htmlFor="documentation-upload"
          >
            {formState.documentationFile
              ? formState.documentationFileName
              : 'Upload Documentation'}
          </ModernButton>
        </Box>

        {/* Database Select */}
        <FormControl fullWidth>
          <ModernInputLabel id="database-label">Database Name</ModernInputLabel>
          <ModernSelect
            labelId="database-label"
            value={formState.database || ''}
            onChange={handleFieldChange('database')}
            label="Database Name"
          >
            {loadingDatabases ? (
              <MenuItem value="" disabled>Loading databases...</MenuItem>
            ) : (
              databases.map((db) => (
                <MenuItem key={db} value={db}>
                  {db}
                </MenuItem>
              ))
            )}
          </ModernSelect>
        </FormControl>

        {/* Table Select */}
        <FormControl fullWidth>
          <ModernInputLabel id="table-label">Table Name</ModernInputLabel>
          <ModernSelect
            labelId="table-label"
            value={formState.table || ''}
            onChange={handleFieldChange('table')}
            label="Table Name"
            disabled={!formState.database}
          >
            {loadingTables ? (
              <MenuItem value="" disabled>Loading tables...</MenuItem>
            ) : (
              tables.map((tbl) => (
                <MenuItem key={tbl} value={tbl}>
                  {tbl}
                </MenuItem>
              ))
            )}
          </ModernSelect>
        </FormControl>

        {/* Measure Value Select */}
        <FormControl fullWidth>
          <ModernInputLabel id="measure-label">Measure Value</ModernInputLabel>
          <ModernSelect
            labelId="measure-label"
            value={formState.measureValue || ''}
            onChange={handleFieldChange('measureValue')}
            label="Measure Value"
            disabled={!formState.table}
          >
            {loadingMeasures ? (
              <MenuItem value="" disabled>Loading measure values...</MenuItem>
            ) : (
              measureNames.map((mVal) => (
                <MenuItem key={mVal} value={mVal}>
                  {mVal}
                </MenuItem>
              ))
            )}
          </ModernSelect>
        </FormControl>
      </Stack>

      {/* Action Buttons */}
      <Box sx={{
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 2,
        mt: 4,
        width: '100%'
      }}>
        <ModernButton
          onClick={handleCancel}
          variant="outlined"
        >
          Cancel
        </ModernButton>
        <ModernButton
          onClick={handleSave}
          variant="contained"
        >
          Save
        </ModernButton>
      </Box>
    </SideBar>
  );
};

export default DatabaseSidebar;
