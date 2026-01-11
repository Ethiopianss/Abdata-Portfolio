import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders header navigation links', () => {
  render(<App />);
  const homeLink = screen.getByText(/Home/i);
  const aboutLink = screen.getByText(/About/i);
  const skillsLink = screen.getByText(/Skills/i);
  const projectsLink = screen.getByText(/Projects/i);
  const contactLink = screen.getByText(/Contact/i);

  expect(homeLink).toBeInTheDocument();
  expect(aboutLink).toBeInTheDocument();
  expect(skillsLink).toBeInTheDocument();
  expect(projectsLink).toBeInTheDocument();
  expect(contactLink).toBeInTheDocument();
});
