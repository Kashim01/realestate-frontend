import React, { useState } from 'react';
import { updateUserRoles } from '../services/api'; // Adjust import path to your api.js

const UpdateUserRoles = () => {
  const [email, setEmail] = useState('');
  const [roleInput, setRoleInput] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !roleInput.trim()) {
      setMessage('Please enter email and roles to remove.');
      return;
    }

    const rolesToRemove = roleInput
      .split(',')
      .map(role => role.trim())
      .filter(role => role);

    try {
      const response = await updateUserRoles(email, rolesToRemove);
      setMessage(response.data.message || 'Roles updated successfully');
    } catch (error) {
      const errMsg = error.response?.data || error.message;
      setMessage(`Error: ${JSON.stringify(errMsg)}`);
    }
  };

  return (
    <div>
      <h2>Update User Roles (Admin Only)</h2>
      <form onSubmit={handleSubmit}>
        <label>
          User Email:
          <input 
            type="email" 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            required 
            style={{ marginLeft: '10px', width: '300px' }}
          />
        </label>
        <div style={{ marginTop: '15px' }}>
          <label>
            Roles to delete (comma-separated):
            <input
              type="text"
              value={roleInput}
              onChange={(e) => setRoleInput(e.target.value)}
              placeholder="e.g. Staff, Moderator"
              style={{ marginLeft: '10px', width: '300px' }}
              required
            />
          </label>
        </div>
        <button type="submit" style={{ marginTop: '20px' }}>Update Roles</button>
      </form>
      {message && <p style={{ marginTop: '15px', fontWeight: 'bold' }}>{message}</p>}
    </div>
  );
};

export default UpdateUserRoles;
