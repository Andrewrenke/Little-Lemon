import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import { BookingForm } from "../BookingForm";
import { theme } from "../../theme/theme";

// Helper function to render component with theme
const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};

describe("BookingForm Component", () => {
  const mockOnConfirm = jest.fn();
  const mockOnBack = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders booking form with all sections", () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

    expect(screen.getByText("Reserve Table")).toBeInTheDocument();
    expect(screen.getByText("Select Date")).toBeInTheDocument();
    expect(screen.getByText("Select Time")).toBeInTheDocument();
    expect(screen.getByText("Number of Guests")).toBeInTheDocument();
    expect(screen.getByText("Seating Preference")).toBeInTheDocument();
  });

  test("submit button is disabled when form is empty", () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

    const submitButton = screen.getByRole("button", {
      name: /confirm reservation/i,
    });
    expect(submitButton).toBeDisabled();
  });

  test("back button calls onBack handler", () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

    const backButton = screen.getAllByRole("button")[0]; // First button is back
    fireEvent.click(backButton);
    expect(mockOnBack).toHaveBeenCalledTimes(1);
  });

  test("allows date selection", () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

    const dateInput = screen.getByLabelText(/select date/i);
    fireEvent.change(dateInput, { target: { value: "2025-12-31" } });
    expect(dateInput).toHaveValue("2025-12-31");
  });

  test("renders all time slots", () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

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

    timeSlots.forEach((time) => {
      expect(screen.getByLabelText(time)).toBeInTheDocument();
    });
  });

  test("allows selecting number of guests", () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

    const guestOptions = ["1", "2", "3", "4", "5", "6+"];
    guestOptions.forEach((option) => {
      expect(screen.getByLabelText(option)).toBeInTheDocument();
    });
  });

  test("allows selecting seating preference", () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

    expect(screen.getByLabelText("Indoor")).toBeInTheDocument();
    expect(screen.getByLabelText("Outdoor")).toBeInTheDocument();
  });

  test("enables submit button when all fields are filled", async () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

    // Fill date
    const dateInput = screen.getByLabelText(/select date/i);
    fireEvent.change(dateInput, { target: { value: "2025-12-31" } });

    // Select time
    const timeRadio = screen.getByLabelText("6:00 PM");
    fireEvent.click(timeRadio);

    // Select guests
    const guestsRadio = screen.getByLabelText("2");
    fireEvent.click(guestsRadio);

    // Select seating
    const seatingRadio = screen.getByLabelText("Indoor");
    fireEvent.click(seatingRadio);

    await waitFor(() => {
      const submitButton = screen.getByRole("button", {
        name: /confirm reservation/i,
      });
      expect(submitButton).not.toBeDisabled();
    });
  });

  test("calls onConfirm with form data when submitted", async () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

    // Fill all fields
    const dateInput = screen.getByLabelText(/select date/i);
    fireEvent.change(dateInput, { target: { value: "2025-12-31" } });

    fireEvent.click(screen.getByLabelText("7:00 PM"));
    fireEvent.click(screen.getByLabelText("4"));
    fireEvent.click(screen.getByLabelText("Outdoor"));

    // Submit form
    const submitButton = screen.getByRole("button", {
      name: /confirm reservation/i,
    });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnConfirm).toHaveBeenCalledWith({
        date: "2025-12-31",
        time: "7:00 PM",
        guests: "4",
        seating: "outdoor",
      });
    });
  });

  test("date input has minimum date of today", () => {
    renderWithTheme(
      <BookingForm onConfirm={mockOnConfirm} onBack={mockOnBack} />
    );

    const dateInput = screen.getByLabelText(/select date/i) as HTMLInputElement;
    const today = new Date().toISOString().split("T")[0];
    expect(dateInput.min).toBe(today);
  });
});
