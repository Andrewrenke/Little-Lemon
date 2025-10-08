import { render, screen, fireEvent } from "@testing-library/react";
import { ThemeProvider } from "@mui/material/styles";
import { HomeScreen } from "../HomeScreen";
import { theme } from "../../theme/theme";

const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};

describe("HomeScreen Component", () => {
  const mockOnReserveClick = jest.fn();
  const mockOnMenuClick = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders restaurant information", () => {
    renderWithTheme(
      <HomeScreen
        onReserveClick={mockOnReserveClick}
        onMenuClick={mockOnMenuClick}
      />
    );

    expect(screen.getByText("Little Lemon")).toBeInTheDocument();
    expect(screen.getByText("Mediterranean Restaurant")).toBeInTheDocument();
    expect(screen.getByText("Welcome!")).toBeInTheDocument();
    expect(
      screen.getByText(/Experience authentic Mediterranean flavors/i)
    ).toBeInTheDocument();
  });

  test("displays restaurant location and hours", () => {
    renderWithTheme(
      <HomeScreen
        onReserveClick={mockOnReserveClick}
        onMenuClick={mockOnMenuClick}
      />
    );

    expect(
      screen.getByText("123 Mediterranean Ave, Chicago")
    ).toBeInTheDocument();
    expect(screen.getByText("Open: 11:00 AM - 10:00 PM")).toBeInTheDocument();
  });

  test("renders Reserve Table button and handles click", () => {
    renderWithTheme(
      <HomeScreen
        onReserveClick={mockOnReserveClick}
        onMenuClick={mockOnMenuClick}
      />
    );

    const reserveButtons = screen.getAllByText(/Reserve Table/i);
    fireEvent.click(reserveButtons[0]);
    expect(mockOnReserveClick).toHaveBeenCalledTimes(1);
  });

  test("renders View Menu button and handles click", () => {
    renderWithTheme(
      <HomeScreen
        onReserveClick={mockOnReserveClick}
        onMenuClick={mockOnMenuClick}
      />
    );

    const menuButton = screen.getByText("View Menu");
    fireEvent.click(menuButton);
    expect(mockOnMenuClick).toHaveBeenCalledTimes(1);
  });

  test("displays featured dishes section", () => {
    renderWithTheme(
      <HomeScreen
        onReserveClick={mockOnReserveClick}
        onMenuClick={mockOnMenuClick}
      />
    );

    expect(screen.getByText("Featured Dishes")).toBeInTheDocument();
    expect(screen.getByText("Grilled Mediterranean Fish")).toBeInTheDocument();
    expect(screen.getByText("Traditional Greek Salad")).toBeInTheDocument();
  });

  test("displays restaurant features", () => {
    renderWithTheme(
      <HomeScreen
        onReserveClick={mockOnReserveClick}
        onMenuClick={mockOnMenuClick}
      />
    );

    expect(screen.getByText("Why Choose Little Lemon?")).toBeInTheDocument();
    expect(screen.getByText("Fresh")).toBeInTheDocument();
    expect(screen.getByText("Authentic")).toBeInTheDocument();
    expect(screen.getByText("Daily sourced ingredients")).toBeInTheDocument();
    expect(screen.getByText("Traditional recipes")).toBeInTheDocument();
  });

  test("renders call-to-action button", () => {
    renderWithTheme(
      <HomeScreen
        onReserveClick={mockOnReserveClick}
        onMenuClick={mockOnMenuClick}
      />
    );

    const ctaButton = screen.getByText("Reserve Your Table Tonight");
    fireEvent.click(ctaButton);
    expect(mockOnReserveClick).toHaveBeenCalled();
  });
});
