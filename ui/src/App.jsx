// ui\src\App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UploadPage from "./pages/UploadPage";
import Dashboard from "./pages/Dashboard";
import CandidateDetailsPage from "./pages/CandidateDetailsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UploadPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/candidate/:id" element={<CandidateDetailsPage />} />
      </Routes>
    </Router>
  );
}

export default App;
