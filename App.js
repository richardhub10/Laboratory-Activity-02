import React, { useState } from 'react';

// Main App component
const App = () => {
  // State to manage the current screen ('login' or 'home')
  const [currentScreen, setCurrentScreen] = useState('login');
  // State to store the user's name from the login screen
  const [userName, setUserName] = useState('');

  // Function to render the correct screen based on the currentScreen state
  const renderScreen = () => {
    switch (currentScreen) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />;
      case 'home':
        return <HomeScreen userName={userName} onLogout={handleLogout} />;
      default:
        return null;
    }
  };

  // Handles the login logic and navigation to the home screen
  const handleLogin = (name) => {
    setUserName(name);
    setCurrentScreen('home');
  };

  // Handles the logout logic and navigation back to the login screen
  const handleLogout = () => {
    setCurrentScreen('login');
    setUserName(''); // Clear the user's name on logout
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-100 p-4 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm border border-slate-200">
        {renderScreen()}
      </div>
    </div>
  );
};

// Login Screen Component
const LoginScreen = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');

  // Handle button press
  const handlePress = () => {
    if (name.trim() !== '' && password.trim() !== '') {
      onLogin(name);
    } else {
      alert('Please enter your name and password.');
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold text-center text-gray-800">Login</h1>
      <input
        type="text"
        placeholder="Name"
        className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button
        onClick={handlePress}
        className="w-full bg-blue-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-blue-600 transition duration-300"
      >
        Login
      </button>
    </div>
  );
};

// Home Screen Component
const HomeScreen = ({ userName, onLogout }) => {
  return (
    // Simulating a React Native View
    <div className="flex flex-col h-full">
      <div className="flex flex-col items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold text-center text-gray-800">Welcome, {userName}!</h1>
        {/* Placeholder image for a logo or banner */}
        <img
          src="https://placehold.co/200x100/A0B2C9/000000?text=App+Logo"
          alt="App Logo"
          className="rounded-lg shadow-md"
        />
      </div>

      {/* Simulating a React Native ScrollView */}
      <div className="overflow-y-auto max-h-[calc(100vh-250px)] pb-4">
        <div className="flex flex-col gap-4">
          <p className="text-gray-600 text-lg">
          </p>
         
        </div>
      </div>
      
      <div className="mt-6">
        <button
          onClick={onLogout}
          className="w-full bg-slate-500 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-slate-600 transition duration-300"
        >
          Go Back
        </button>
      </div>
    </div>
  );
};

export default App;