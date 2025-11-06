import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout as logoutAction } from '../redux/features/authSlice';
import { addLogEntry } from '../redux/features/logs';

const AutoLogout = ({ timeout = 5 * 60 * 1000 }) => {
  const dispatch = useDispatch();
  const timerId = useRef(null);
  const isAuthenticated = useSelector((s) => s.auth.isAuthenticated);
  const accessToken = useSelector((s) => s.auth.accessToken);

  useEffect(() => {
    resetTimer();

    function onActivity() {
      resetTimer();
    }

    // Events that count as user activity
    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll'];

    events.forEach((ev) => {
      window.addEventListener(ev, onActivity, { passive: true });
    });

    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') resetTimer();
    });

    return () => {
      clearTimer();
      events.forEach((ev) => {
        window.removeEventListener(ev, onActivity);
      });
      document.removeEventListener('visibilitychange', () => {});
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAuthenticated]);

  const clearTimer = () => {
    if (timerId.current) {
      clearTimeout(timerId.current);
      timerId.current = null;
    }
  };

  const resetTimer = () => {
    clearTimer();
    // Only run timer when user is authenticated
    if (!isAuthenticated) return;

    timerId.current = setTimeout(async () => {
      // Auto logout
      try {
        const refreshToken = localStorage.getItem('refreshToken');
        const headers = { 'Content-Type': 'application/json' };
        if (accessToken) headers['Authorization'] = `Bearer ${accessToken}`;

        await fetch('http://localhost:5000/api/auth/logout', {
          method: 'POST',
          headers,
          body: JSON.stringify({ refreshToken })
        }).catch(() => {
          /* ignore network errors */
        });
      } catch (e) {
        // ignore
      }

      // Clear client state
      localStorage.removeItem('user');
      localStorage.removeItem('isAuthenticated');
      localStorage.removeItem('refreshToken');
      dispatch(logoutAction());
      dispatch(addLogEntry({
        isError : true, 
        message : 'Logged out due to inactivity.'
    }));
    }, timeout);
  };

  return null;
};

export default AutoLogout;
