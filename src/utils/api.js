import { useAuth } from '../context/AuthContext';

export const useApi = () => {
  const { accessToken, refreshToken, logout } = useAuth();

  const fetchWithToken = async (url, options = {}) => {
    try {
      // Add the access token to the headers
      const headers = {
        ...options.headers,
        'Authorization': `Bearer ${accessToken}`,
      };

      let response = await fetch(url, { ...options, headers });

      // If we get a 401 error, try to refresh the token
      if (response.status === 401) {
        const newToken = await refreshToken();
        
        if (newToken) {
          // Retry the request with the new token
          headers.Authorization = `Bearer ${newToken}`;
          response = await fetch(url, { ...options, headers });
        } else {
          // If we couldn't get a new token, log out
          logout();
          throw new Error('Session expired');
        }
      }

      return response;
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  };

  return { fetchWithToken };
};