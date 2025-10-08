import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import { ConfirmationScreen } from "../ConfirmationScreen";
import { theme } from "../../theme/theme";

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};

describe("ConfirmationScreen Component", () => {
  const mockOnBackToHome = jest.fn();
  const mockBookingData = {
    date: "2025-12-31",
    time: "7:00 PM",
    guests: "4",
    seating: "outdoor",
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders confirmation message", () => {
    renderWithTheme(
      <ConfirmationScreen
        bookingData={mockBookingData}
        onBackToHome={mockOnBackToHome}
      />
    );

    expect(screen.getByText("Your table is reserved!")).toBeInTheDocument();
    expect(
      screen.getByText(/We're excited to see you at Little Lemon/i)
    ).toBeInTheDocument();
  });

  test("displays reservation details", () => {
    renderWithTheme(
      <ConfirmationScreen
        bookingData={mockBookingData}
        onBackToHome={mockOnBackToHome}
      />
    );

    expect(screen.getByText("Reservation Details")).toBeInTheDocument();
    expect(screen.getByText("Date")).toBeInTheDocument();
    expect(screen.getByText("Time")).toBeInTheDocument();
    expect(screen.getByText("Guests")).toBeInTheDocument();
    expect(screen.getByText("Seating")).toBeInTheDocument();
  });

  test("displays formatted date", () => {
    renderWithTheme(
      <ConfirmationScreen
        bookingData={mockBookingData}
        onBackToHome={mockOnBackToHome}
      />
    );

    // Date should be formatted as "Wednesday, December 31, 2025"
    expect(
      screen.getByText(/Wednesday, December 31, 2025/i)
    ).toBeInTheDocument();
  });

  test("displays time correctly", () => {
    renderWithTheme(
      <ConfirmationScreen
        bookingData={mockBookingData}
        onBackToHome={mockOnBackToHome}
      />
    );

    expect(screen.getByText("7:00 PM")).toBeInTheDocument();
  });

  test("displays guest count with correct plural", () => {
    renderWithTheme(
      <ConfirmationScreen
        bookingData={mockBookingData}
        onBackToHome={mockOnBackToHome}
      />
    );

    expect(screen.getByText("4 people")).toBeInTheDocument();
  });

  test("displays guest count as singular for 1 person", () => {
    const singleGuestData = { ...mockBookingData, guests: "1" };
    renderWithTheme(
      <ConfirmationScreen
        bookingData={singleGuestData}
        onBackToHome={mockOnBackToHome}
      />
    );

    expect(screen.getByText("1 person")).toBeInTheDocument();
  });

  test("displays seating preference capitalized", () => {
    renderWithTheme(
      <ConfirmationScreen
        bookingData={mockBookingData}
        onBackToHome={mockOnBackToHome}
      />
    );

    expect(screen.getByText(/outdoor/i)).toBeInTheDocument();
  });

  test("displays contact information", () => {
    renderWithTheme(
      <ConfirmationScreen
        bookingData={mockBookingData}
        onBackToHome={mockOnBackToHome}
      />
    );

    expect(
      screen.getByText(/A confirmation email has been sent to you/i)
    ).toBeInTheDocument();
    expect(screen.getByText("(555) 123-4567")).toBeInTheDocument();
  });

  test("back to home button calls handler", () => {
    renderWithTheme(
      <ConfirmationScreen
        bookingData={mockBookingData}
        onBackToHome={mockOnBackToHome}
      />
    );

    const backButton = screen.getByRole("button", { name: /back to home/i });
    fireEvent.click(backButton);
    expect(mockOnBackToHome).toHaveBeenCalledTimes(1);
  });
});
