import { useState, useEffect } from 'react';
import type { User } from '../types/user';

interface UserFormProps {
  onSubmit: (name: string, email: string) => void;
  editingUser: User | null;
  onCancel: () => void;
}

function UserForm({ onSubmit, editingUser, onCancel }: UserFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (editingUser) {
      setName(editingUser.name);
      setEmail(editingUser.email);
    } else {
      setName('');
      setEmail('');
    }
  }, [editingUser]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && email.trim()) {
      onSubmit(name.trim(), email.trim());
      setName('');
      setEmail('');
    }
  };

  const handleCancel = () => {
    setName('');
    setEmail('');
    onCancel();
  };

  return (
    <div className="user-form">
      <h2>{editingUser ? 'Edit User' : 'Create New User'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            required
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingUser ? 'Update User' : 'Create User'}
          </button>
          {editingUser && (
            <button type="button" onClick={handleCancel} className="btn-secondary">
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default UserForm;
