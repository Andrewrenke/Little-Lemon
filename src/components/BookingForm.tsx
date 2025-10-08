import { useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  IconButton,
  Stack,
  TextField,
  Alert,
} from "@mui/material";
import {
  CalendarMonth as CalendarIcon,
  AccessTime as ClockIcon,
  People as UsersIcon,
  LocationOn as MapPinIcon,
  ArrowBack as ArrowLeftIcon,
} from "@mui/icons-material";

/**
 * Interface for booking form data
 */
interface BookingData {
  date: string;
  time: string;
  guests: string;
  seating: string;
}

/**
 * Props for BookingForm component
 */
interface BookingFormProps {
  onConfirm: (data: BookingData) => void;
  onBack: () => void;
}

/**
 * BookingForm Component
 * Allows users to reserve a table by selecting date, time, number of guests, and seating preference
 * Includes form validation and accessibility features
 */
export function BookingForm({ onConfirm, onBack }: BookingFormProps) {
  const [formData, setFormData] = useState<BookingData>({
    date: "",
    time: "",
    guests: "",
    seating: "",
  });

  const [errors, setErrors] = useState({
    date: "",
    time: "",
    guests: "",
    seating: "",
  });

  const timeSlots = [
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
  ];

  const guestOptions = ["1", "2", "3", "4", "5", "6+"];

  /**
   * Validates the form and displays error messages if any field is empty
   * @returns true if form is valid, false otherwise
   */
  const validateForm = (): boolean => {
    const newErrors = {
      date: formData.date ? "" : "Please select a date",
      time: formData.time ? "" : "Please select a time",
      guests: formData.guests ? "" : "Please select number of guests",
      seating: formData.seating ? "" : "Please select seating preference",
    };

    setErrors(newErrors);
    return !Object.values(newErrors).some((error) => error !== "");
  };

  /**
   * Handles form submission
   * Validates form and calls onConfirm callback if valid
   */
  const handleSubmit = () => {
    if (validateForm()) {
      onConfirm(formData);
    }
  };

  /**
   * Checks if all required form fields are filled
   */
  const isFormValid =
    formData.date && formData.time && formData.guests && formData.seating;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "grey.50", px: 3, py: 3 }}>
      {/* Header */}
      <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 4 }}>
        <IconButton onClick={onBack} sx={{ color: "secondary.main" }}>
          <ArrowLeftIcon />
        </IconButton>
        <Typography
          variant="h5"
          sx={{ fontWeight: 600, color: "secondary.main" }}
        >
          Reserve Table
        </Typography>
      </Stack>

      <Stack spacing={3}>
        {/* Date Selection */}
        <Card>
          <CardContent sx={{ p: 3 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ mb: 2 }}
            >
              <CalendarIcon sx={{ color: "primary.main", fontSize: 20 }} />
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                Select Date
              </Typography>
            </Stack>
            <TextField
              type="date"
              fullWidth
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
              inputProps={{
                min: new Date().toISOString().split("T")[0],
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: 2,
                },
              }}
            />
          </CardContent>
        </Card>

        {/* Time Selection */}
        <Card>
          <CardContent sx={{ p: 3 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ mb: 2 }}
            >
              <ClockIcon sx={{ color: "primary.main", fontSize: 20 }} />
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                Select Time
              </Typography>
            </Stack>
            <RadioGroup
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: 1,
              }}
            >
              {timeSlots.map((time) => (
                <FormControlLabel
                  key={time}
                  value={time}
                  control={<Radio size="small" />}
                  label={time}
                  sx={{
                    m: 0,
                    "& .MuiFormControlLabel-label": {
                      fontSize: "0.875rem",
                    },
                  }}
                />
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Guests Selection */}
        <Card>
          <CardContent sx={{ p: 3 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ mb: 2 }}
            >
              <UsersIcon sx={{ color: "primary.main", fontSize: 20 }} />
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                Number of Guests
              </Typography>
            </Stack>
            <RadioGroup
              value={formData.guests}
              onChange={(e) =>
                setFormData({ ...formData, guests: e.target.value })
              }
              row
              sx={{ flexWrap: "wrap", gap: 2 }}
            >
              {guestOptions.map((guests) => (
                <FormControlLabel
                  key={guests}
                  value={guests}
                  control={<Radio />}
                  label={guests}
                  sx={{ m: 0 }}
                />
              ))}
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Seating Selection */}
        <Card>
          <CardContent sx={{ p: 3 }}>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1.5}
              sx={{ mb: 2 }}
            >
              <MapPinIcon sx={{ color: "primary.main", fontSize: 20 }} />
              <Typography variant="body1" sx={{ fontWeight: 500 }}>
                Seating Preference
              </Typography>
            </Stack>
            <RadioGroup
              value={formData.seating}
              onChange={(e) =>
                setFormData({ ...formData, seating: e.target.value })
              }
              row
              sx={{ gap: 4 }}
            >
              <FormControlLabel
                value="indoor"
                control={<Radio />}
                label="Indoor"
                sx={{ m: 0 }}
              />
              <FormControlLabel
                value="outdoor"
                control={<Radio />}
                label="Outdoor"
                sx={{ m: 0 }}
              />
            </RadioGroup>
          </CardContent>
        </Card>

        {/* Confirm Button */}
        <Button
          type="button"
          variant="contained"
          color="primary"
          fullWidth
          size="large"
          onClick={handleSubmit}
          disabled={!isFormValid}
          aria-label="Confirm reservation"
          aria-disabled={!isFormValid}
          sx={{
            height: 56,
            borderRadius: 3,
            fontSize: "1rem",
            fontWeight: 600,
            transition: "all 0.2s ease-in-out",
            "&:hover": {
              transform: isFormValid ? "scale(1.02)" : "none",
              boxShadow: isFormValid ? 4 : 0,
            },
          }}
        >
          Confirm Reservation
        </Button>
      </Stack>
    </Box>
  );
}
