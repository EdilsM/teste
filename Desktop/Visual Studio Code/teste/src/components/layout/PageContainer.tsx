import type { ReactNode } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
} from '@mui/material';

type PageContainerProps = {
  title: string;
  subtitle?: string;
  children: ReactNode;
};

export default function PageContainer({
  title,
  subtitle,
  children,
}: PageContainerProps) {
  return (
    <Box
      component="main"
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 5 },
            border: '1px solid',
            borderColor: 'divider',
            width: '100%',
            boxSizing: 'border-box',
          }}
        >          
          <Typography
            component="h1"
            variant="h4"
            fontWeight={700}
            gutterBottom
          >
            {title}
          </Typography>

          {subtitle && (
            <Typography
              color="text.secondary"
              sx={{ mb: 4 }}
            >
              {subtitle}
            </Typography>
          )}

          {children}
        </Paper>
      </Container>
    </Box>
  );
}