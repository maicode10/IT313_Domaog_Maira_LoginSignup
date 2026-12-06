import React, { useState } from 'react';
import ProfileScreen from './components/ProfileScreen';
import LoginScreen from './components/LoginScreen';
import SignUpScreen from './components/SignUpScreen';

const seedUsers = [
  {
    id: 'u1',
    name: 'Ana Reyes',
    email: 'ana.reyes@ustp.edu.ph',
    studentId: '2023001234',
    password: 'Password123',
  },
];


export default function App() {
  const [users, setUsers] = useState(seedUsers);
  const [currentUser, setCurrentUser] = useState(null);
  const [screen, setScreen] = useState('login');

  function handleLogin(user) {
    setCurrentUser(user);
    setScreen('profile');
  }

  function handleSignup(newUser) {
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setScreen('profile');
  }

  function handleUpdateName(id, newName) {
    const updatedUsers = users.map((user) =>
      user.id === id ? { ...user, name: newName } : user
    );
    setUsers(updatedUsers);
    setCurrentUser(updatedUsers.find((user) => user.id === id));
  }

  function handleLogout() {
    setCurrentUser(null);
    setScreen('login');
  }

    if (screen === 'signup') {
    return (
      <SignupScreen
        users={users}
        onSignup={handleSignup}
        onGoToLogin={() => setScreen('login')}
      />
    );
  }

  if (screen === 'profile' && currentUser) {
    return (
      <ProfileScreen
        user={currentUser}
        onUpdateName={handleUpdateName}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <LoginScreen
      users={users}
      onLogin={handleLogin}
      onGoToSignup={() => setScreen('signup')}
    />
  );
}