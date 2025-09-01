import { useState } from 'react';
import {
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Typography,
  CircularProgress,
  Alert,
  Paper,
  Container,
  Box,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAuth } from '../contexts/AuthContext';
import { convertToCSV, findOrCreateFolder, createFile } from '../utils/driveUtils';
import type { FormSubmissionData } from '../types';

const StyledContainer = styled(Container)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  minHeight: '100vh',
  paddingTop: theme.spacing(6),
  paddingBottom: theme.spacing(6),
  backgroundColor: '#f9fafb',
}));

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  maxWidth: 480,
  width: '100%',
  borderRadius: 12,
  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  marginBottom: theme.spacing(2.5),
  '& .MuiOutlinedInput-root': {
    borderRadius: 8,
    backgroundColor: '#fff',
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main,
    },
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2.5),
  padding: theme.spacing(1.2),
  borderRadius: 8,
  fontSize: '1rem',
  textTransform: 'none',
}));

const StyledFormBox = styled(Box)(() => ({
  width: '100%',
  '& form': {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
}));

const Form = () => {
  const { authState } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState<FormSubmissionData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    newsletter: false,
    timestamp: '',
  });

  const validateEmail = (email: string): boolean => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (!formData.name.trim()) {
      setError('Name is required');
      return;
    }
    if (!formData.email.trim() || !validateEmail(formData.email)) {
      setError('Valid email is required');
      return;
    }

    try {
      setLoading(true);
      const submissionData = { ...formData, timestamp: new Date().toISOString() };
      const csvContent = convertToCSV(submissionData);

      const baseFolder = await findOrCreateFolder(import.meta.env.VITE_GOOGLE_DRIVE_FOLDER);
      const userFolder = await findOrCreateFolder(authState.user?.email || 'user', baseFolder);

      const filename = `form-submission-${Date.now()}.csv`;
      await createFile(userFolder, csvContent, filename);

      setSuccess(true);
      setFormData({ name: '', email: '', phone: '', company: '', newsletter: false, timestamp: '' });
    } catch (err) {
      console.error('Submission error:', err);
      setError('Failed to submit form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  return (
    <StyledContainer maxWidth="sm">
      <StyledPaper elevation={0}>
        <Typography
          component="h1"
          variant="h5"
          sx={{ mb: 3, textAlign: 'center', fontWeight: 600 }}
        >
          Contact Form
        </Typography>

        <StyledFormBox>
          <form onSubmit={handleSubmit}>
            {error && (
              <Alert severity="error" sx={{ mb: 2, borderRadius: 2 }}>
                {error}
              </Alert>
            )}
            {success && (
              <Alert severity="success" sx={{ mb: 2, borderRadius: 2 }}>
                Form submitted successfully!
              </Alert>
            )}

            <StyledTextField
              required
              fullWidth
              label="Name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              disabled={loading}
              placeholder="Enter your full name"
            />

            <StyledTextField
              required
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
              placeholder="your.email@example.com"
            />

            <StyledTextField
              fullWidth
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              disabled={loading}
              placeholder="+1 (234) 567-8900"
            />

            <StyledTextField
              fullWidth
              label="Company"
              name="company"
              value={formData.company}
              onChange={handleChange}
              disabled={loading}
              placeholder="Your company name"
            />

            <FormControlLabel
              control={
                <Checkbox
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleChange}
                  disabled={loading}
                />
              }
              label={<Typography variant="body2">Subscribe to our newsletter</Typography>}
              sx={{ mt: 1, mb: 1 }}
            />

            <StyledButton
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading}
            >
              {loading ? <CircularProgress size={22} color="inherit" /> : 'Submit'}
            </StyledButton>
          </form>
        </StyledFormBox>
      </StyledPaper>
    </StyledContainer>
  );
};

export default Form;
