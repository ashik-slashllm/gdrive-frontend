# Sage GDrive Connect

A TypeScript + React application that integrates with Google Drive API to store form submissions as CSV files.

## Features

- React + TypeScript + Vite setup
- Material-UI components for a clean, responsive UI
- Google OAuth 2.0 authentication
- Google Drive API integration
- Form validation and error handling
- CSV file generation and storage
- Automatic folder structure creation in Google Drive

## Prerequisites

Before you begin, make sure you have:

1. Node.js (v14 or higher)
2. npm (v6 or higher)
3. A Google Cloud Console project with:
   - OAuth 2.0 credentials
   - Google Drive API enabled
   - API key

## Setup Instructions

1. Clone the repository and install dependencies:

```bash
npm install
```

2. Create a `.env` file in the root directory with your Google credentials:

```env
VITE_GOOGLE_CLIENT_ID=your-client-id-here
VITE_GOOGLE_API_KEY=your-api-key-here
VITE_GOOGLE_DRIVE_FOLDER=Sage
```

3. Configure Google Cloud Console:
   - Go to [Google Cloud Console](https://console.cloud.google.com)
   - Create a new project or select an existing one
   - Enable the Google Drive API
   - Create OAuth 2.0 credentials:
     - Application type: Web application
     - Authorized JavaScript origins: `http://localhost:5173` (for development)
     - Authorized redirect URIs: `http://localhost:5173`
   - Create an API key

4. Start the development server:

```bash
npm run dev
```

## Project Structure

```
src/
├── components/     # React components
│   ├── Form.tsx   # Main form component
│   ├── Header.tsx # Application header
│   └── Login.tsx  # Login component
├── contexts/      # React contexts
│   └── AuthContext.tsx # Authentication context
├── styles/        # Styled components
│   └── FormStyles.ts
├── types/         # TypeScript types
│   ├── global.d.ts
│   └── index.ts
├── utils/         # Utility functions
│   └── driveUtils.ts
└── App.tsx        # Main application component
```

## Features

1. **Authentication**
   - Google OAuth 2.0 integration
   - Automatic token refresh
   - Protected routes

2. **Form**
   - Required fields validation
   - Email format validation
   - Loading states
   - Success/error feedback

3. **Google Drive Integration**
   - Automatic folder structure creation
   - CSV file generation
   - Secure file upload

## Development

To start development:

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Security Considerations

- OAuth 2.0 credentials are stored in environment variables
- All API requests use HTTPS
- Form inputs are validated
- Access tokens are managed securely
- Limited Drive API scope used

## Error Handling

The application includes comprehensive error handling for:
- Authentication failures
- API errors
- Form validation
- Network issues
- File operation errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.
