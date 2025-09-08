import React, { useState } from "react";
import EditModal from "./EditModal";

export default function UserList({ users, editUser, deleteUser }) {
  const [editingUser, setEditingUser] = useState(null);

  return (
    <div className="user-list">
      <h2>Users</h2>
      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>{u.name}</td>
                <td>{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <button onClick={() => setEditingUser(u)}>Edit</button>
                  <button onClick={() => deleteUser(u.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      {editingUser && (
        <EditModal
          user={editingUser}
          closeModal={() => setEditingUser(null)}
          editUser={editUser}
        />
      )}
    </div>
  );
}
