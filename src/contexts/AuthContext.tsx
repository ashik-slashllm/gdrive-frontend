import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { AuthState } from '../types';

const AuthContext = createContext<{
  authState: AuthState;
  login: () => Promise<void>;
  logout: () => void;
}>({
  authState: { isAuthenticated: false, user: null },
  login: async () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
  });

  useEffect(() => {
    const initializeGoogleApi = async () => {
      try {
        await new Promise<void>((resolve) => {
          gapi.load('client', () => resolve());
        });
        
        const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
        if (!apiKey) {
          throw new Error('Google API Key is not configured');
        }
        await gapi.client.init({
          apiKey: apiKey,
          discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/drive/v3/rest'],
        });

        // Check if there's a stored session
        const token = localStorage.getItem('googleAccessToken');
        if (token) {
          const userInfo = localStorage.getItem('userInfo');
          if (userInfo) {
            const user = JSON.parse(userInfo);
            setAuthState({
              isAuthenticated: true,
              user: {
                email: user.email,
                name: user.name,
              },
            });
            setAccessToken(token);
          }
        }
      } catch (error) {
        console.error('Error initializing Google API:', error);
      }
    };

    initializeGoogleApi();
  }, []);

  const [accessToken, setAccessToken] = useState<string | null>(null);

  const login = async () => {
    try {
      const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
      if (!clientId) {
        throw new Error('Google Client ID is not configured');
      }
      const client = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: 'https://www.googleapis.com/auth/drive.file https://www.googleapis.com/auth/userinfo.profile https://www.googleapis.com/auth/userinfo.email',
        callback: async (response) => {
          if (response.access_token) {
            const token = response.access_token;
            setAccessToken(token);
            
            // Get user info
            const userResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            });
            const userData = await userResponse.json();

            const userInfo = {
              email: userData.email,
              name: userData.name,
            };

            // Store token and user info
            localStorage.setItem('googleAccessToken', token);
            localStorage.setItem('userInfo', JSON.stringify(userInfo));

            setAuthState({
              isAuthenticated: true,
              user: userInfo,
            });
          }
        },
      });

      client.requestAccessToken();
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  };

  const logout = () => {
    if (accessToken) {
      google.accounts.oauth2.revoke(accessToken, () => {
        setAuthState({ isAuthenticated: false, user: null });
        setAccessToken(null);
        localStorage.removeItem('googleAccessToken');
        localStorage.removeItem('userInfo');
      });
    } else {
      setAuthState({ isAuthenticated: false, user: null });
      localStorage.removeItem('googleAccessToken');
      localStorage.removeItem('userInfo');
    }
  };

  return (
    <AuthContext.Provider value={{ authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
