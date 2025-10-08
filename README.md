# 🍋 Little Lemon Restaurant - Table Reservation App

A modern, responsive web application for Little Lemon Mediterranean Restaurant built with React, TypeScript, and Material-UI.

## 📋 Project Overview

This application allows customers to:

- Browse the restaurant menu
- View featured dishes
- Reserve a table with specific date, time, guest count, and seating preferences
- Receive booking confirmation

## 🎨 Features

- **Modern UI**: Built with Material-UI components and custom Little Lemon theme
- **Responsive Design**: Optimized for mobile and desktop devices
- **Form Validation**: Real-time validation for booking form
- **Accessibility**: ARIA labels and semantic HTML
- **Type Safety**: Full TypeScript implementation
- **State Management**: React hooks for local state

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.14.0 or higher recommended)
- npm or yarn package manager

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd little-lemon
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Start the development server:

```bash
npm start
# or
yarn start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🧪 Testing

Run the test suite:

```bash
npm test
# or
yarn test
```

Run tests with coverage:

```bash
npm test -- --coverage
# or
yarn test --coverage
```

## 🏗️ Project Structure

```
src/
├── components/          # React components
│   ├── HomeScreen.tsx          # Main landing page
│   ├── MenuScreen.tsx          # Menu display
│   ├── BookingForm.tsx         # Reservation form
│   ├── ConfirmationScreen.tsx  # Booking confirmation
│   └── Fallback/
│       └── ImageWithFallback.tsx  # Image error handling
├── theme/
│   └── theme.ts        # MUI custom theme configuration
├── App.tsx             # Main app component with routing
├── index.tsx           # App entry point with ThemeProvider
└── index.css           # Global styles

```

## 🎨 Design System

### Colors

- **Primary (Yellow)**: #F4CE14
- **Secondary (Dark Green)**: #495E57
- **Background**: #FFFFFF
- **Text**: #333333

### Typography

- Font Family: Inter, Roboto, sans-serif
- Responsive font sizes using MUI breakpoints

## 📱 Screens

1. **Home Screen**: Restaurant info, featured dishes, quick reserve button
2. **Menu Screen**: Full menu with categories, ratings, and prep times
3. **Booking Form**: Multi-step reservation form with validation
4. **Confirmation Screen**: Booking summary with contact information

## ✨ Key Features Implementation

### Form Validation

- Date: Must be today or future date
- Time: Selection from available time slots
- Guests: 1-6+ people
- Seating: Indoor/Outdoor preference
- Submit button disabled until all fields are valid

### Accessibility

- Semantic HTML elements
- ARIA labels for form inputs
- Keyboard navigation support
- Screen reader friendly

### Responsiveness

- Mobile-first design
- Breakpoints: xs (0px), sm (600px), md (960px), lg (1280px), xl (1920px)
- Flexible layouts using MUI Grid and Stack

## 🛠️ Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Material-UI (MUI) v7** - Component library
- **Material Icons** - Icon set
- **React Testing Library** - Unit testing
- **Jest** - Test runner

## 📝 Available Scripts

- `npm start` - Run development server
- `npm test` - Run tests
- `npm run build` - Build for production
- `npm run eject` - Eject from Create React App (one-way operation)

## 🤝 Contributing

This is a course project for Meta's Frontend Developer Certificate program.

## 📄 License

This project is part of the Coursera Frontend Course from Meta.

## 👨‍💻 Author

Created as part of Meta Frontend Developer Certificate program.

---

**Note**: This application is for educational purposes as part of the Meta Frontend Developer course on Coursera.
