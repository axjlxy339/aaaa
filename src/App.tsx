import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Report from "@/pages/Report";
import Start from "@/pages/Start";
import Survey from "@/pages/Survey";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Start />} />
        <Route path="/survey" element={<Survey />} />
        <Route path="/report" element={<Report />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
