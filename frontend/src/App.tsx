import { useState, useEffect } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import type { User } from './types/user';
import { userApi } from './services/api';
import './App.css';

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await userApi.getAll();
      setUsers(data);
    } catch (err) {
      setError('Failed to load users. Make sure the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (name: string, email: string) => {
    try {
      setError(null);
      setSuccess(null);
      const newUser = await userApi.create({ name, email });
      setUsers([...users, newUser]);
      setSuccess(`User "${name}" created successfully!`);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to create user');
      console.error(err);
    }
  };

  const handleUpdateUser = async (name: string, email: string) => {
    if (!editingUser) return;

    try {
      setError(null);
      setSuccess(null);
      const updatedUser = await userApi.update(editingUser.id, { name, email });
      setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
      setEditingUser(null);
      setSuccess(`User "${name}" updated successfully!`);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to update user');
      console.error(err);
    }
  };

  const handleDeleteUser = async (id: string) => {
    const userToDelete = users.find(u => u.id === id);
    if (!confirm('Are you sure you want to delete this user?')) return;

    try {
      setError(null);
      setSuccess(null);
      await userApi.delete(id);
      setUsers(users.filter(u => u.id !== id));
      setSuccess(`User "${userToDelete?.name}" deleted successfully!`);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Failed to delete user');
      console.error(err);
    }
  };

  const handleSubmit = (name: string, email: string) => {
    if (editingUser) {
      handleUpdateUser(name, email);
    } else {
      handleCreateUser(name, email);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>User Management System</h1>
      </header>

      <main className="app-main">
        {error && (
          <div className="error-message">
            {error}
            <button onClick={() => setError(null)} className="close-btn">×</button>
          </div>
        )}

        {success && (
          <div className="success-message">
            {success}
            <button onClick={() => setSuccess(null)} className="close-btn">×</button>
          </div>
        )}

        <UserForm
          onSubmit={handleSubmit}
          editingUser={editingUser}
          onCancel={() => setEditingUser(null)}
        />

        {loading ? (
          <div className="loading">Loading users...</div>
        ) : (
          <UserList
            users={users}
            onEdit={setEditingUser}
            onDelete={handleDeleteUser}
          />
        )}
      </main>
    </div>
  );
}

export default App;
