import React, { useState, useEffect } from 'react';
import Link from '@docusaurus/Link';

// This component will dynamically render Login/Signup or Logout based on auth state
export default function AuthNavbarItem() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check login status on component mount and when local storage changes
    const checkLoginStatus = () => {
      setIsLoggedIn(localStorage.getItem('isLoggedIn') === 'true');
    };
    checkLoginStatus();

    // Listen for changes in localStorage from other tabs/windows or explicit events
    window.addEventListener('storage', checkLoginStatus);
    window.addEventListener('authChange', checkLoginStatus);

    return () => {
      window.removeEventListener('storage', checkLoginStatus);
      window.removeEventListener('authChange', checkLoginStatus);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userPassword'); // Remove stored password
    // Remove personalization background if they were stored
    localStorage.removeItem('userSoftwareBg');
    localStorage.removeItem('userHardwareBg');
    
    setIsLoggedIn(false);
    alert('Logged out successfully!');

    window.dispatchEvent(new Event('authChange')); // Dispatch event
    window.location.href = '/'; // Redirect to home after logout
  };

  if (isLoggedIn) {
    return (
      <button
        onClick={handleLogout}
        className="button button--secondary navbar__item" // Docusaurus button styling, also acts as navbar item
      >
        Logout
      </button>
    );
  } else {
    return (
      <>
        <Link
          className="navbar__item navbar__link"
          to="/login"
        >
          Login
        </Link>
        <Link
          className="navbar__item navbar__link button button--primary"
          to="/signup"
        >
          Sign Up
        </Link>
      </>
    );
  }
}
