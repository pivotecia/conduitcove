// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders conduitcove title', () => {
    render(<App />);
    const titleElement = screen.getByText(/conduitcove/i);
    expect(titleElement).toBeInTheDocument();
});
