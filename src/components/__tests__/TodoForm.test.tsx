import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { TodoForm } from '../TodoForm';

describe('TodoForm', () => {
  it('should render input and submit button', () => {
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    expect(screen.getByTestId('todo-input')).toBeInTheDocument();
    expect(screen.getByTestId('todo-submit')).toBeInTheDocument();
  });

  it('should call onAddTodo when form is submitted with valid text', () => {
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    const input = screen.getByTestId('todo-input') as HTMLInputElement;
    const submitButton = screen.getByTestId('todo-submit');

    fireEvent.change(input, { target: { value: 'New todo' } });
    fireEvent.click(submitButton);

    expect(mockAddTodo).toHaveBeenCalledTimes(1);
    expect(mockAddTodo).toHaveBeenCalledWith('New todo');
    expect(input.value).toBe('');
  });

  it('should not call onAddTodo with empty text', () => {
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    const submitButton = screen.getByTestId('todo-submit');
    fireEvent.click(submitButton);

    expect(mockAddTodo).not.toHaveBeenCalled();
  });

  it('should not call onAddTodo with whitespace only', () => {
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    const input = screen.getByTestId('todo-input') as HTMLInputElement;
    const submitButton = screen.getByTestId('todo-submit');

    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(submitButton);

    expect(mockAddTodo).not.toHaveBeenCalled();
  });

  it('should submit on Enter key press', () => {
    const mockAddTodo = vi.fn();
    render(<TodoForm onAddTodo={mockAddTodo} />);

    const input = screen.getByTestId('todo-input') as HTMLInputElement;

    fireEvent.change(input, { target: { value: 'Enter todo' } });
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' });

    expect(mockAddTodo).toHaveBeenCalledWith('Enter todo');
  });
});
