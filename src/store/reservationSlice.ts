import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ReservationState {
  selectedDate: string | null;
  selectedTime: string | null;
  numberOfGuests: number;
  occasion: string;
  isSubmitting: boolean;
  submitError: string | null;
  submitSuccess: boolean;
}

const initialState: ReservationState = {
  selectedDate: null,
  selectedTime: null,
  numberOfGuests: 1,
  occasion: '',
  isSubmitting: false,
  submitError: null,
  submitSuccess: false,
};

const reservationSlice = createSlice({
  name: 'reservation',
  initialState,
  reducers: {
    setSelectedDate: (state, action: PayloadAction<string>) => {
      state.selectedDate = action.payload;
      // Reset time when date changes
      state.selectedTime = null;
    },
    setSelectedTime: (state, action: PayloadAction<string>) => {
      state.selectedTime = action.payload;
    },
    setNumberOfGuests: (state, action: PayloadAction<number>) => {
      state.numberOfGuests = action.payload;
    },
    setOccasion: (state, action: PayloadAction<string>) => {
      state.occasion = action.payload;
    },
    setSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
    setSubmitError: (state, action: PayloadAction<string | null>) => {
      state.submitError = action.payload;
    },
    setSubmitSuccess: (state, action: PayloadAction<boolean>) => {
      state.submitSuccess = action.payload;
    },
    resetForm: (state) => {
      state.selectedDate = null;
      state.selectedTime = null;
      state.numberOfGuests = 1;
      state.occasion = '';
      state.isSubmitting = false;
      state.submitError = null;
      state.submitSuccess = false;
    },
    resetSubmitStatus: (state) => {
      state.isSubmitting = false;
      state.submitError = null;
      state.submitSuccess = false;
    },
  },
});

export const {
  setSelectedDate,
  setSelectedTime,
  setNumberOfGuests,
  setOccasion,
  setSubmitting,
  setSubmitError,
  setSubmitSuccess,
  resetForm,
  resetSubmitStatus,
} = reservationSlice.actions;

export default reservationSlice.reducer;
