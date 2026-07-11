import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Card from '../Card';
import PageHeader from '../PageHeader';
import { ShieldAlert } from 'lucide-react';

describe('Card Component', () => {
  it('renders title and subtitle correctly', () => {
    render(<Card title="Emergency shelter" subtitle="St. Mary Relief Camp">Camp Content</Card>);
    expect(screen.getByText('Emergency shelter')).toBeInTheDocument();
    expect(screen.getByText('St. Mary Relief Camp')).toBeInTheDocument();
    expect(screen.getByText('Camp Content')).toBeInTheDocument();
  });

  it('renders card with footer elements', () => {
    render(<Card title="Shelter Card" footer={<div>Footer Actions</div>}>Body</Card>);
    expect(screen.getByText('Footer Actions')).toBeInTheDocument();
  });
});

describe('PageHeader Component', () => {
  it('renders page header title and description', () => {
    render(<PageHeader title="Monsoon Dashboard" description="Live status of emergency responders" icon={ShieldAlert} />);
    expect(screen.getByText('Monsoon Dashboard')).toBeInTheDocument();
    expect(screen.getByText('Live status of emergency responders')).toBeInTheDocument();
  });

  it('renders header actions when provided', () => {
    render(
      <PageHeader
        title="Checklist"
        icon={ShieldAlert}
        actions={<button>Create Action</button>}
      />
    );
    expect(screen.getByRole('button', { name: 'Create Action' })).toBeInTheDocument();
  });
});
