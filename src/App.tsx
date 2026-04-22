import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
// Imported Pages
import { ExecutiveSummary } from './pages/ExecutiveSummary';
import { SMERegistry } from './pages/SMERegistry';
import { HighYieldMonitor } from './pages/HighYieldMonitor';
import { HardwareSentinel } from './pages/HardwareSentinel';
import { Client360 } from './pages/Client360';
import { DigitalAdoption } from './pages/DigitalAdoption';
import { BehavioralCredit } from './pages/BehavioralCredit';
import { RiskPrediction } from './pages/RiskPrediction';
import { LoanApproval } from './pages/LoanApproval';
import { SystemAudit } from './pages/SystemAudit';
export function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<ExecutiveSummary />} />
          <Route path="/registry" element={<SMERegistry />} />
          <Route path="/yield-monitor" element={<HighYieldMonitor />} />
          <Route path="/hardware" element={<HardwareSentinel />} />
          <Route path="/client/:id" element={<Client360 />} />
          <Route path="/digital-adoption" element={<DigitalAdoption />} />
          <Route path="/credit-scoring" element={<BehavioralCredit />} />
          <Route path="/risk" element={<RiskPrediction />} />
          <Route path="/loans" element={<LoanApproval />} />
          <Route path="/audit" element={<SystemAudit />} />
        </Routes>
      </Layout>
    </Router>);

}