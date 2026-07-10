import { render, screen } from '@testing-library/react';
import App from './App';

test('renders customer feedback form title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Customer Feedback Form/i);
  expect(titleElement).toBeInTheDocument();
});
