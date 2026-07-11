import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, act } from '@testing-library/react';
import SOS from '../SOS';

describe('SOS Emergency Page Component', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  it('renders standard layout and the big SOS trigger button', () => {
    render(<SOS />);
    expect(screen.getByRole('button', { name: /SOS/i })).toBeInTheDocument();
  });

  it('initiates the countdown when SOS button is clicked', () => {
    render(<SOS />);
    const sosBtn = screen.getByRole('button', { name: /SOS/i });
    fireEvent.click(sosBtn);

    expect(screen.getByText('Connecting Rescue Frequencies...')).toBeInTheDocument();
    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('allows user to cancel countdown before dispatching beacon', () => {
    render(<SOS />);
    const sosBtn = screen.getByRole('button', { name: /SOS/i });
    fireEvent.click(sosBtn);

    const cancelBtn = screen.getByRole('button', { name: /Cancel Distress Order/i });
    fireEvent.click(cancelBtn);

    expect(screen.getByRole('button', { name: /SOS/i })).toBeInTheDocument();
  });

  it('transitions to active broadcasting after the countdown finishes', () => {
    render(<SOS />);
    const sosBtn = screen.getByRole('button', { name: /SOS/i });
    fireEvent.click(sosBtn);

    // Fast-forward 5 seconds of countdown within act()
    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(screen.getByText(/Emergency Beacon Transmitting/i)).toBeInTheDocument();
  });
});
