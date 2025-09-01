import { Button, Container, Typography, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAuth } from '../contexts/AuthContext';
import GoogleIcon from '@mui/icons-material/Google';

const StyledContainer = styled(Container)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(6),
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  borderRadius: 16,
  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
  backdropFilter: 'blur(10px)',
  background: 'rgba(255, 255, 255, 0.95)',
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(8),
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(1.5, 4),
  borderRadius: 30,
  textTransform: 'none',
  fontSize: '1.1rem',
  background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
  boxShadow: '0 3px 5px 2px rgba(33, 203, 243, .3)',
  '&:hover': {
    background: 'linear-gradient(45deg, #1976D2 30%, #21CBF3 90%)',
    boxShadow: '0 4px 10px 2px rgba(33, 203, 243, .4)',
  },
}));

const Login = () => {
  const { login } = useAuth();

  const handleLogin = async () => {
    try {
      await login();
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    <StyledContainer maxWidth="sm">
      <StyledPaper>
        <Typography 
          component="h1" 
          variant="h3" 
          gutterBottom 
          sx={{ 
            fontWeight: 700,
            background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
            backgroundClip: 'text',
            textFillColor: 'transparent',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 3
          }}
        >
          Sage GDrive Connect
        </Typography>
        <Typography 
          variant="body1" 
          align="center" 
          sx={{ 
            mb: 4,
            color: 'text.secondary',
            maxWidth: 400,
            lineHeight: 1.6
          }}
        >
          Connect securely with your Google account to manage form submissions and store them directly in your Google Drive.
        </Typography>
        <StyledButton
          variant="contained"
          onClick={handleLogin}
          startIcon={<GoogleIcon />}
        >
          Sign in with Google
        </StyledButton>
      </StyledPaper>
    </StyledContainer>
  );
};

export default Login;
