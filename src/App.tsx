import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Form from './components/Form';
import Login from './components/Login';
import { useAuth } from './contexts/AuthContext';

const theme = createTheme();

const App = () => {
  const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
    const { authState } = useAuth();
    
    if (!authState.isAuthenticated) {
      return <Login />;
    }

    return <>{children}</>;
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <Router>
          <Header />
          <Routes>
            <Route path="/" element={
              <ProtectedRoute>
                <Form />
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
