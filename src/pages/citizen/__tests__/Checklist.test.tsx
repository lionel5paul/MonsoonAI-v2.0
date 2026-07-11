import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Checklist from '../Checklist';

describe('Checklist Page Component', () => {
  it('renders the page header and all list categories', () => {
    render(<Checklist />);
    expect(screen.getByText('Emergency Preparedness Checklist')).toBeInTheDocument();
    expect(screen.getByText('Survival Kit & Medical Packs')).toBeInTheDocument();
    expect(screen.getByText('Structural Shielding & Auxiliary Systems')).toBeInTheDocument();
  });

  it('allows toggling checklist items on click', () => {
    render(<Checklist />);
    
    // Find item that is incomplete
    const taskItem = screen.getByText('Prepare 3-day backup of critical family medicine prescriptions');
    expect(taskItem).toBeInTheDocument();
    
    // Click parent element to toggle completion
    fireEvent.click(taskItem);
    
    // Check that style/class changed or updated (the input checkbox completed state updates)
    const checkbox = screen.getAllByRole('checkbox')[2];
    expect(checkbox).toBeChecked();
  });

  it('can reset all checklist items', () => {
    render(<Checklist />);
    
    const resetBtn = screen.getByRole('button', { name: /Reset/i });
    fireEvent.click(resetBtn);

    // All checkboxes should be unchecked
    const checkboxes = screen.getAllByRole('checkbox');
    checkboxes.forEach((cb) => {
      expect(cb).not.toBeChecked();
    });
    expect(screen.getByText('0% Prepared')).toBeInTheDocument();
  });

  it('can mark all checklist items as done', () => {
    render(<Checklist />);
    
    const doneBtn = screen.getByRole('button', { name: /Mark Done/i });
    fireEvent.click(doneBtn);

    // All checkboxes should be checked
    const checkboxes = screen.getAllByRole('checkbox');
    checkboxes.forEach((cb) => {
      expect(cb).toBeChecked();
    });
    expect(screen.getByText('100% Prepared')).toBeInTheDocument();
  });
});
