import React from "react";
import ReactFlow, { Background, Controls } from "reactflow";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "reactflow/dist/style.css";

import HomePage from "./pages/HomePage";
import SignIn from "./pages/SignIn";
import GraphCreatorPage from "./pages/GraphCreator"


export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/signin" element={<SignIn />}/>
        <Route path="/graphCreator" element={<GraphCreatorPage />}/>
      </Routes>
    </Router>
  )

};


