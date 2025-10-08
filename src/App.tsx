import { useState } from "react";
import { HomeScreen } from "./components/HomeScreen";
import { BookingForm } from "./components/BookingForm";
import { ConfirmationScreen } from "./components/ConfirmationScreen";
import { MenuScreen } from "./components/MenuScreen";

type Screen = "home" | "booking" | "confirmation" | "menu";

interface BookingData {
  date: string;
  time: string;
  guests: string;
  seating: string;
}

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("home");
  const [bookingData, setBookingData] = useState<BookingData>({
    date: "",
    time: "",
    guests: "",
    seating: "",
  });

  const handleReserveClick = () => {
    setCurrentScreen("booking");
  };

  const handleMenuClick = () => {
    setCurrentScreen("menu");
  };

  const handleBookingConfirm = (data: BookingData) => {
    setBookingData(data);
    setCurrentScreen("confirmation");
  };

  const handleBackToHome = () => {
    setCurrentScreen("home");
    // Reset booking data when going back to home
    setBookingData({
      date: "",
      time: "",
      guests: "",
      seating: "",
    });
  };

  const handleBackToHome_FromBooking = () => {
    setCurrentScreen("home");
  };

  return (
    <>
      {currentScreen === "home" && (
        <HomeScreen
          onReserveClick={handleReserveClick}
          onMenuClick={handleMenuClick}
        />
      )}

      {currentScreen === "booking" && (
        <BookingForm
          onConfirm={handleBookingConfirm}
          onBack={handleBackToHome_FromBooking}
        />
      )}

      {currentScreen === "confirmation" && (
        <ConfirmationScreen
          bookingData={bookingData}
          onBackToHome={handleBackToHome}
        />
      )}

      {currentScreen === "menu" && (
        <MenuScreen
          onBack={handleBackToHome_FromBooking}
          onReserveClick={handleReserveClick}
        />
      )}
    </>
  );
}
