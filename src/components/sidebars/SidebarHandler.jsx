
import React from 'react';
import ThingsPropertyBar from "./ThingSideBar";
import DatabaseSidebar from './SensorSideBar';

const SidebarHandler = ({ node, onUpdate, onClose }) => {
  if (!node) return null;

  const getSidebarComponent = () => {
    switch (node.data.type) {
      case 'thing':
        return (
          <ThingsPropertyBar 
            node={node} 
            onUpdate={onUpdate} 
            onClose={onClose} 
          />
        );
      case 'sensor':
        return (
          <DatabaseSidebar
            node={node}
            onUpdate={onUpdate}
            onClose={onClose}
          />
        );
      case 'actuator':
        return (<ThingsPropertyBar 
            node={node} 
            onUpdate={onUpdate} 
            onClose={onClose} 
          />
        );
    
      default:
        console.warn(`Unknown node type: ${node.data.type}`);
        return null;
    }
  };

  return getSidebarComponent();
};

export default SidebarHandler;