import { AppBar, Toolbar, Typography, Button, Box, Avatar } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAuth } from '../contexts/AuthContext';

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'linear-gradient(45deg, #2196F3 30%, #21CBF3 90%)',
  boxShadow: '0 3px 5px 2px rgba(33, 203, 243, .15)',
}));

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  padding: theme.spacing(1, 2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(1, 6),
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: 20,
  padding: theme.spacing(1, 3),
  textTransform: 'none',
  color: 'white',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  '&:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    border: '1px solid rgba(255, 255, 255, 0.5)',
  },
}));

const Header = () => {
  const { authState, logout } = useAuth();

  return (
    <StyledAppBar position="static">
      <StyledToolbar>
        <Typography 
          variant="h6" 
          component="div" 
          sx={{ 
            flexGrow: 1,
            fontWeight: 700,
            letterSpacing: 0.5,
            fontSize: { xs: '1.2rem', sm: '1.5rem' }
          }}
        >
          Sage GDrive Connect
        </Typography>
        {authState.isAuthenticated && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Avatar 
                sx={{ 
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  width: 36,
                  height: 36,
                  fontSize: '1rem'
                }}
              >
                {authState.user?.name?.[0]?.toUpperCase()}
              </Avatar>
              <Typography 
                variant="body1" 
                sx={{ 
                  display: { xs: 'none', sm: 'block' },
                  color: 'rgba(255, 255, 255, 0.9)'
                }}
              >
                {authState.user?.name}
              </Typography>
            </Box>
            <StyledButton variant="outlined" onClick={logout}>
              Logout
            </StyledButton>
          </Box>
        )}
      </StyledToolbar>
    </StyledAppBar>
  );
};

export default Header;
