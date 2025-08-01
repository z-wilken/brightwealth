"use client";

import { useState } from 'react';

const ProfilePage = () => {
  const [user, setUser] = useState({
    name: 'John Doe',
    email: 'john.doe@example.com',
    goals: 'Build an emergency fund, Start investing, Career change',
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  return (
    <div className="container" style={{ paddingTop: '120px' }}>
      <h1 className="section-header">My Profile</h1>
      <div className="profile-card">
        {isEditing ? (
          <form>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" value={user.name} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input type="email" id="email" name="email" value={user.email} onChange={handleInputChange} />
            </div>
            <div className="form-group">
              <label htmlFor="goals">What are you hoping to achieve?</label>
              <textarea id="goals" name="goals" value={user.goals} onChange={handleInputChange}></textarea>
            </div>
            <button type="button" className="cta-button" onClick={handleEditToggle}>
              Save
            </button>
          </form>
        ) : (
          <div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p><strong>Goals:</strong> {user.goals}</p>
            <button className="cta-button" onClick={handleEditToggle}>
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;