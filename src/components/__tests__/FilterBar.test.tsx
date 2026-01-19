import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterBar } from '../FilterBar';
import { FilterType } from '../../types/todo';

describe('FilterBar', () => {
  const defaultProps = {
    currentFilter: 'all' as FilterType,
    onFilterChange: vi.fn(),
    activeCount: 3,
    completedCount: 2,
    onClearCompleted: vi.fn(),
  };

  it('should render todo count', () => {
    render(<FilterBar {...defaultProps} />);

    expect(screen.getByTestId('todo-count')).toHaveTextContent('3 items left');
  });

  it('should render singular form for one item', () => {
    render(<FilterBar {...defaultProps} activeCount={1} />);

    expect(screen.getByTestId('todo-count')).toHaveTextContent('1 item left');
  });

  it('should render all filter buttons', () => {
    render(<FilterBar {...defaultProps} />);

    expect(screen.getByTestId('filter-all')).toBeInTheDocument();
    expect(screen.getByTestId('filter-active')).toBeInTheDocument();
    expect(screen.getByTestId('filter-completed')).toBeInTheDocument();
  });

  it('should highlight current filter', () => {
    render(<FilterBar {...defaultProps} currentFilter="active" />);

    const activeButton = screen.getByTestId('filter-active');
    expect(activeButton).toHaveClass('bg-blue-500');
  });

  it('should call onFilterChange when filter button is clicked', () => {
    const mockOnFilterChange = vi.fn();
    render(<FilterBar {...defaultProps} onFilterChange={mockOnFilterChange} />);

    const completedButton = screen.getByTestId('filter-completed');
    fireEvent.click(completedButton);

    expect(mockOnFilterChange).toHaveBeenCalledTimes(1);
    expect(mockOnFilterChange).toHaveBeenCalledWith('completed');
  });

  it('should render clear completed button when there are completed todos', () => {
    render(<FilterBar {...defaultProps} completedCount={2} />);

    expect(screen.getByTestId('clear-completed')).toBeInTheDocument();
    expect(screen.getByTestId('clear-completed')).toHaveTextContent(
      'Clear completed (2)'
    );
  });

  it('should not render clear completed button when there are no completed todos', () => {
    render(<FilterBar {...defaultProps} completedCount={0} />);

    expect(screen.queryByTestId('clear-completed')).not.toBeInTheDocument();
  });

  it('should call onClearCompleted when clear completed button is clicked', () => {
    const mockOnClearCompleted = vi.fn();
    render(
      <FilterBar {...defaultProps} onClearCompleted={mockOnClearCompleted} />
    );

    const clearButton = screen.getByTestId('clear-completed');
    fireEvent.click(clearButton);

    expect(mockOnClearCompleted).toHaveBeenCalledTimes(1);
  });
});
