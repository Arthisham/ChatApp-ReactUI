import React, { useEffect, useState } from "react";
import { api } from "../api/api";
import { useNavigate } from "react-router-dom";

interface UsersListProps {
  userId: string;
  onLogout: () => void;
}

const UsersList: React.FC<UsersListProps> = ({ userId, onLogout }) => {
  const [users, setUsers] = useState<any[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/user").then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="h-screen bg-gray-100 flex flex-col">
      <div className="bg-blue-600 text-white p-4 flex justify-between items-center">
        <h2 className="text-xl font-bold">Chat Users</h2>
        <button onClick={onLogout} className="bg-white text-blue-600 px-3 py-1 rounded-md">
          Logout
        </button>
      </div>
      <div className="flex-1 p-4 space-y-2 overflow-y-auto">
        {users.map((user) => (
          <div
            key={user._id}
            onClick={() => navigate(`/chat/${user._id}`)}
            className="bg-white shadow-sm rounded-md p-3 cursor-pointer hover:bg-blue-50"
          >
            <p className="font-medium text-gray-700">{user.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersList;
