import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';
import { logout, selectUser, selectIsAuthenticated, selectAccessToken } from '../redux/features/authSlice';
import { addLogEntry } from "../redux/features/logs";
import LogoutConfirm from './LogoutConfirm';

 const links = [
    { name: "Home", path: "/" },
    { name: "Leaderboard", path: "/leaderboard" },
    { name: "Community", path: "/community" },
    { name: "Shop", path: "/shop" },
  ];

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const user = useSelector(selectUser);
    const accessToken = useSelector(selectAccessToken);
    const isAuthenticated = useSelector(selectIsAuthenticated);
    const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

    const handleLogout = async () => {
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const headers = { 'Content-Type': 'application/json' };
        if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;

        const response = await fetch('http://localhost:5000/api/auth/logout', {
          method: 'POST',
          headers,
          body: JSON.stringify({ refreshToken })
        });

        if (response.ok) {
          // Clear client session
          localStorage.removeItem('user');
          localStorage.removeItem('isAuthenticated');
          localStorage.removeItem('refreshToken');
          dispatch(logout());
          navigate('/');
          dispatch(addLogEntry({
            isError : false, 
            message: 'Logged out successfully'
          }));
        } else {
          const err = await response.json().catch(() => ({ message: 'Unknown error' }));
          dispatch(addLogEntry({
            isError : false, 
            message :'Logout failed: ' + (err.message || 'Unknown error')
          }));
        }
      } catch (error) {
        dispatch(addLogEntry({
            isError : false, 
            message :'Logout failed: ' + (error.message || 'Unknown error')
          }));
      }
    };
    
    const confirmLogout = async () => {
      setShowLogoutConfirm(false);
      await handleLogout();
    };

    const cancelLogout = () => setShowLogoutConfirm(false);
    
  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-gray-900 text-white shadow-md">
      <h1 className="text-2xl font-bold text-amber-400">Mt. Mika</h1>
      { !isAuthenticated &&
        <ul className="hidden md:flex gap-6 font-medium">
          {links.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`hover:text-blue-500 transition ${
                    location.pathname === link.path ? 
                    "font-bold text-blue-600 dark:text-blue-400" : ""
                  }`}
                >
                  {link.name}
                </Link>
              ))}
        </ul>
      }

      <div className="flex items-center gap-4">
        {user ? (
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-gray-800 px-3 py-2 rounded-lg">
              <span className="text-gray-200 font-medium">
                {user.username}
              </span>
            </div>
            <button 
              onClick={() => setShowLogoutConfirm(true)}
              className="bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-red-400 px-4 py-2 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 border border-gray-700"
            >
              Logout
            </button>
          </div>
        ) : (
          <button className="bg-amber-400 hover:bg-amber-500 text-black px-6 py-2 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex items-center gap-2">
           
            <Link to="/login">Play Now</Link> 
          </button>
        )}
      </div>
      <LogoutConfirm isOpen={showLogoutConfirm} onConfirm={confirmLogout} onCancel={cancelLogout} />
    </nav>
  );
};

export default Navbar;
