import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./screens/login";
import Register from "./screens/register";
import UsersList from "./chat-screens/UserList";
import ChatScreen from "./chat-screens/ChatRoom";
import PrivateRoute from "./PrivateRoute";

const App: React.FC = () => {
  const [token, setToken] = useState<string | null>(localStorage.getItem("token"));
  const [userId, setUserId] = useState<string | null>(localStorage.getItem("userId"));

  const handleLogin = (newToken: string, newUserId: string) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("userId", newUserId);
    setToken(newToken);
    setUserId(newUserId);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    setToken(null);
    setUserId(null);
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<Navigate to={token ? "/userList" : "/login"} replace />}
        />

        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/userList"
          element={<PrivateRoute token={token} element={<UsersList userId={userId!} onLogout={handleLogout} />} />}
        />
        <Route
          path="/chat/:receiverId"
          element={<PrivateRoute token={token} element={<ChatScreen userId={userId!} />} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
