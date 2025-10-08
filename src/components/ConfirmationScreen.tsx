import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Avatar,
  Stack,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  CalendarMonth as CalendarIcon,
  AccessTime as ClockIcon,
  People as UsersIcon,
  LocationOn as MapPinIcon
} from '@mui/icons-material';

interface BookingData {
  date: string;
  time: string;
  guests: string;
  seating: string;
}

interface ConfirmationScreenProps {
  bookingData: BookingData;
  onBackToHome: () => void;
}

export function ConfirmationScreen({ bookingData, onBackToHome }: ConfirmationScreenProps) {

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <Box 
      sx={{ 
        minHeight: '100vh', 
        bgcolor: 'grey.50', 
        px: { xs: 3, sm: 4 }, 
        py: { xs: 4, sm: 6 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* Success Icon and Header */}
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Avatar 
          sx={{ 
            width: { xs: 80, sm: 96 }, 
            height: { xs: 80, sm: 96 }, 
            bgcolor: 'success.light',
            mx: 'auto',
            mb: 3
          }}
        >
          <CheckCircleIcon 
            sx={{ 
              fontSize: { xs: 48, sm: 56 }, 
              color: 'success.main' 
            }} 
          />
        </Avatar>
        
        <Typography 
          variant="h3" 
          sx={{ 
            color: 'secondary.main', 
            fontWeight: 'bold',
            mb: 1,
            fontSize: { xs: '1.75rem', sm: '2.25rem' }
          }}
        >
          Your table is reserved!
        </Typography>
        
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ maxWidth: 300, mx: 'auto' }}
        >
          We're excited to see you at Little Lemon
        </Typography>
      </Box>

      {/* Booking Summary */}
      <Card sx={{ width: '100%', maxWidth: 400, mb: 4 }}>
        <CardContent sx={{ p: 3 }}>
          <Typography 
            variant="h5" 
            sx={{ 
              textAlign: 'center', 
              mb: 3, 
              fontWeight: 600 
            }}
          >
            Reservation Details
          </Typography>
          
          <Stack spacing={3}>
            <Stack direction="row" alignItems="center" spacing={2}>
              <CalendarIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Date
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {formatDate(bookingData.date)}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={2}>
              <ClockIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Time
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {bookingData.time}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={2}>
              <UsersIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Guests
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500 }}>
                  {bookingData.guests} {bookingData.guests === "1" ? "person" : "people"}
                </Typography>
              </Box>
            </Stack>

            <Stack direction="row" alignItems="center" spacing={2}>
              <MapPinIcon sx={{ color: 'primary.main', fontSize: 20 }} />
              <Box>
                <Typography variant="body2" color="text.secondary">
                  Seating
                </Typography>
                <Typography variant="body1" sx={{ fontWeight: 500, textTransform: 'capitalize' }}>
                  {bookingData.seating}
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </CardContent>
      </Card>

      {/* Additional Info */}
      <Card 
        sx={{ 
          width: '100%', 
          maxWidth: 400, 
          mb: 4,
          bgcolor: 'rgba(244, 206, 20, 0.1)'
        }}
      >
        <CardContent sx={{ p: 3 }}>
          <Typography 
            variant="body2" 
            sx={{ 
              textAlign: 'center', 
              lineHeight: 1.6,
              color: 'text.primary'
            }}
          >
            A confirmation email has been sent to you. Please arrive 15 minutes early. 
            For any changes, call us at{" "}
            <Typography 
              component="span" 
              sx={{ 
                fontWeight: 600, 
                color: 'secondary.main' 
              }}
            >
              (555) 123-4567
            </Typography>
          </Typography>
        </CardContent>
      </Card>

      {/* Back to Home Button */}
      <Button
        variant="outlined"
        color="secondary"
        size="large"
        onClick={onBackToHome}
        sx={{ 
          width: '100%',
          maxWidth: 300,
          height: { xs: 48, sm: 56 },
          borderRadius: 3,
          fontSize: { xs: '1rem', sm: '1.125rem' }
        }}
      >
        Back to Home
      </Button>
    </Box>
  );
}