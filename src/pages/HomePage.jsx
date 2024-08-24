import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Box, Typography, Container } from "@mui/material";

export default function HomePage() {
  const navigate = useNavigate();

  const handleSignInClick = () => {
    navigate('/signIn');
  };

  return (
    <Container
      maxWidth={false}
      disableGutters
      sx={{
        height: '100vh',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage:
          'radial-gradient(circle at center, hsl(220, 30%, 10%), hsl(220, 25%, 5%))',
        color: '#fff',
      }}
    >
      <Box
        sx={{
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 4,
          animation: 'fadeIn 1s ease-in-out',
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: 'bold',
            color: 'hsl(210, 90%, 90%)',
            textShadow: '0 2px 6px hsla(0, 0%, 0%, 0.5)',
            animation: 'slideIn 1.2s ease-out',
          }}
        >
          Welcome to Zeus
        </Typography>
        <Typography
          variant="subtitle1"
          sx={{
            fontSize: '1.2rem',
            color: 'hsl(210, 70%, 85%)',
            maxWidth: '600px',
            lineHeight: 1.6,
          }}
        >
          Empower your operations with intelligent systems designed to innovate and simplify.
        </Typography>
        <Button
          variant="contained"
          size="large"
          aria-label="Get started with Zeus"
          sx={{
            padding: '0.8rem 3rem',
            fontSize: '1.2rem',
            borderRadius: '50px',
            backgroundColor: 'hsl(220, 70%, 50%)',
            color: '#fff',
            boxShadow: '0 6px 12px hsla(0, 0%, 0%, 0.5)',
            textTransform: 'none',
            transition: 'all 0.3s ease',
            '&:hover': {
              backgroundColor: 'hsl(220, 70%, 40%)',
              boxShadow: '0 8px 16px hsla(0, 0%, 0%, 0.6)',
            },
          }}
          onClick={handleSignInClick}
        >
          Get Started
        </Button>
      </Box>
      <style>
        {`
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          @keyframes slideIn {
            from {
              transform: translateY(-20px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }
        `}
      </style>
    </Container>
  );
}
