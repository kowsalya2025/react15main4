import React, { useState, useEffect } from "react";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";
import "./App.css";

export default function App() {
  const [users, setUsers] = useState([]);

  // Optional: fetch initial users from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        // Map to only keep name, email, role
        const mappedUsers = data.map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          role: "User"
        }));
        setUsers(mappedUsers);
      })
      .catch((err) => console.error(err));
  }, []);

  // Add new user
  const addUser = (user) => {
    const newUser = { ...user, id: Date.now() };
    setUsers((prev) => [...prev, newUser]);
  };

  // Edit user
  const editUser = (updatedUser) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === updatedUser.id ? updatedUser : u))
    );
  };

  // Delete user
  const deleteUser = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      setUsers((prev) => prev.filter((u) => u.id !== id));
    }
  };

  return (
    <div className="app">
      <h1>User Management System</h1>
      <UserForm addUser={addUser} />
      <UserList users={users} editUser={editUser} deleteUser={deleteUser} />
    </div>
  );
}

