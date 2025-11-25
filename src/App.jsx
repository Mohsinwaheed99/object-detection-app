import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Home from './components/Home';
import Layout from './components/Layout';
import ImageObjectDetection from './components/ImageObjectDetection';
import AIDetectionFlow from './components/AIDetectionFlow';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/image-detection" element={<ImageObjectDetection />} />
          <Route path="/webcam-detection" element={<AIDetectionFlow />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;