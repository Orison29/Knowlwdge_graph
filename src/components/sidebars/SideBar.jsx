import React from "react";
import {
  Box,
  Avatar,
  Typography,
  Divider,
  List,
  ListItem,
  ListItemText,
  CircularProgress,
} from "@mui/material";
import { SideBar, StyledListItem, StyledDivider } from "./CustomSidebarComponents"

export default function Sidebar({ userData, things, loading, onDragStart }) {
  return (
    <SideBar>
      {/* User Avatar */}
      <Avatar
        sx={{
          bgcolor: "rgba(255, 255, 255, 0.1)", // Dimmer background
          color: (theme) => theme.palette.primary.contrastText,
          width: 64,
          height: 64,
          fontSize: "1.5rem",
          marginBottom: 2,
          boxShadow: "0 0 15px rgba(255, 255, 255, 0.3)", // Softer glowing effect
        }}
      >
        {userData?.username?.charAt(0).toUpperCase() || "U"}
      </Avatar>

      {/* User Details */}
      <Typography
        variant="body1"
        sx={{ fontWeight: 600, marginBottom: 1, color: "rgba(255, 255, 255, 0.9)" }}
      >
        {userData.username}
      </Typography>
      <Typography variant="body2" sx={{ color: "rgba(255, 255, 255, 0.6)" }}>
        ID: {userData.userId}
      </Typography>

      {/* Divider */}
      <StyledDivider />

      {/* IoT Devices Title */}
      <Typography
        variant="subtitle2"
        sx={{
          textAlign: "center",
          marginBottom: 2,
          marginTop: 2,
          fontWeight: 700,
          letterSpacing: "1px",
          color: "rgba(255, 255, 255, 0.85)", // High contrast text
        }}
      >
        IoT Devices
      </Typography>

      {/* IoT Devices List */}
      {loading ? (
        <CircularProgress sx={{ color: "rgba(255, 255, 255, 0.8)" }} />
      ) : (
        <List sx={{ width: "100%", color: "inherit" }}>
          {things.map((thing, index) => (
            <StyledListItem
              key={index}
              draggable
              onDragStart={(event) => onDragStart(event, thing)}
            >
              <ListItemText
                primary={
                  <Typography variant="body1" sx={{ fontWeight: 600 }}>
                    {thing.thingName}
                  </Typography>
                }
                secondary={
                  <Typography
                    variant="body2"
                    sx={{ color: "rgba(255, 255, 255, 0.7)" }}
                  >
                    ID: {thing.thingId}
                  </Typography>
                }
              />
            </StyledListItem>
          ))}
        </List>
      )}
    </SideBar>
  );
}
