# 🧪 Testing Documentation

## Overview

This document outlines the testing strategy and coverage for the Little Lemon Restaurant web application.

## Testing Framework

- **Test Runner**: Jest (via Create React App)
- **Testing Library**: React Testing Library
- **Coverage Tool**: Jest Coverage

## Running Tests

### Run all tests

```bash
npm test
# or
yarn test
```

### Run tests with coverage

```bash
npm test -- --coverage --watchAll=false
# or
yarn test --coverage --watchAll=false
```

### Run specific test file

```bash
npm test BookingForm.test.tsx
# or
yarn test BookingForm.test.tsx
```

## Test Structure

### Component Tests

All component tests are located in `src/components/__tests__/` directory:

```
src/components/__tests__/
├── BookingForm.test.tsx
├── HomeScreen.test.tsx
└── ConfirmationScreen.test.tsx
```

## Test Coverage

### BookingForm Component

**Location**: `src/components/__tests__/BookingForm.test.tsx`

**Tests**:

1. ✅ Renders with all form sections
2. ✅ Submit button is disabled when form is empty
3. ✅ Back button functionality
4. ✅ Date selection and validation
5. ✅ Time slot rendering and selection
6. ✅ Guest count selection
7. ✅ Seating preference selection
8. ✅ Form validation - all fields required
9. ✅ Form submission with valid data
10. ✅ Minimum date validation (today or future)

**Accessibility Tests**:

- ARIA labels for form inputs
- Keyboard navigation
- Screen reader compatibility

### HomeScreen Component

**Location**: `src/components/__tests__/HomeScreen.test.tsx`

**Tests**:

1. ✅ Restaurant information display
2. ✅ Location and hours display
3. ✅ Reserve Table button functionality
4. ✅ View Menu button functionality
5. ✅ Featured dishes rendering
6. ✅ Restaurant features display
7. ✅ Call-to-action button

### ConfirmationScreen Component

**Location**: `src/components/__tests__/ConfirmationScreen.test.tsx`

**Tests**:

1. ✅ Confirmation message display
2. ✅ Reservation details rendering
3. ✅ Date formatting
4. ✅ Time display
5. ✅ Guest count (singular/plural)
6. ✅ Seating preference display
7. ✅ Contact information
8. ✅ Back to home functionality

## Edge Cases Tested

### BookingForm

- Empty form submission (blocked by disabled button)
- Past date selection (prevented by min attribute)
- Missing field validation
- Form state management

### Date Handling

- Today's date as minimum
- Future dates
- Date formatting
- Invalid date inputs

### Guest Count

- Singular vs plural text ("1 person" vs "2 people")
- All guest options (1-6+)

## Accessibility Testing

### Automated Tests

- ✅ ARIA labels on form inputs
- ✅ Role attributes
- ✅ Required field indicators
- ✅ Button states (enabled/disabled)
- ✅ Error message association

### Manual Testing Checklist

- [ ] Keyboard navigation (Tab, Enter, Space)
- [ ] Screen reader announcements
- [ ] Focus indicators
- [ ] Color contrast
- [ ] Text size responsiveness

## Integration Tests

### User Flows

1. **Complete Booking Flow**

   - Home → Booking Form → Fill Form → Confirmation → Home

2. **Menu Browse Flow**

   - Home → Menu → Back to Home

3. **Form Validation Flow**
   - Attempt submit with empty fields
   - See validation messages
   - Fill fields and submit successfully

## Test Utilities

### renderWithTheme Helper

All tests use a custom render function that wraps components with MUI ThemeProvider:

```typescript
const renderWithTheme = (ui: React.ReactElement) => {
  return render(<ThemeProvider theme={theme}>{ui}</ThemeProvider>);
};
```

## Coverage Goals

| Component          | Target Coverage | Current Status |
| ------------------ | --------------- | -------------- |
| BookingForm        | 90%+            | ✅ Achieved    |
| HomeScreen         | 85%+            | ✅ Achieved    |
| ConfirmationScreen | 85%+            | ✅ Achieved    |
| MenuScreen         | 85%+            | ⏳ Pending     |

## Known Limitations

1. **ImageWithFallback**: Image loading errors are tested with mock handlers
2. **Date Picker**: Browser-specific date input behavior may vary
3. **Responsive Design**: Tests run in JSDOM environment (no actual viewport testing)

## Future Test Improvements

- [ ] Add E2E tests with Cypress or Playwright
- [ ] Visual regression testing
- [ ] Performance testing
- [ ] A11y automated testing with axe-core
- [ ] API mocking for future backend integration
- [ ] Component interaction tests
- [ ] Error boundary testing

## Continuous Integration

Tests should be run in CI/CD pipeline before deployment:

```yaml
# Example GitHub Actions workflow
- name: Run tests
  run: npm test -- --coverage --watchAll=false

- name: Check coverage threshold
  run: npm test -- --coverage --coverageThreshold='{"global":{"branches":80,"functions":80,"lines":80,"statements":80}}'
```

## Debugging Tests

### Common Issues

1. **Theme Provider Errors**

   - Solution: Always use `renderWithTheme()` helper

2. **Async State Updates**

   - Solution: Use `waitFor()` from React Testing Library

3. **MUI Component Queries**
   - Solution: Use `getByRole()` and `getByLabelText()` for better queries

### Debug Mode

Run tests in debug mode:

```bash
node --inspect-brk node_modules/.bin/jest --runInBand
```

## Resources

- [React Testing Library Docs](https://testing-library.com/react)
- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [MUI Testing Guide](https://mui.com/material-ui/guides/testing/)
- [Testing Accessibility](https://testing-library.com/docs/queries/byrole/)

---

Last updated: 2025
