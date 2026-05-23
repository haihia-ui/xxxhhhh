import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Login } from "./pages/Login";
import { Home } from "./pages/Home";
import { Photos } from "./pages/Photos";
import { WriteDiary } from "./pages/WriteDiary";
import { Countdown } from "./pages/Countdown";
import { Profile } from "./pages/Profile";

export default function App() {
  return (
    <Router basename="/xxxhhhh">
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/photos" element={<Photos />} />
        <Route path="/write-diary" element={<WriteDiary />} />
        <Route path="/countdown" element={<Countdown />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  );
}
