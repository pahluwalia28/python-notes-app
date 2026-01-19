import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { TodoItem } from '../TodoItem';
import { Todo } from '../../types/todo';

const mockTodo: Todo = {
  id: '1',
  text: 'Test todo',
  completed: false,
  createdAt: Date.now(),
};

describe('TodoItem', () => {
  it('should render todo text and actions', () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    expect(screen.getByTestId('todo-text-1')).toHaveTextContent('Test todo');
    expect(screen.getByTestId('todo-checkbox-1')).toBeInTheDocument();
    expect(screen.getByTestId('todo-delete-1')).toBeInTheDocument();
  });

  it('should toggle completion when checkbox is clicked', () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    const checkbox = screen.getByTestId('todo-checkbox-1');
    fireEvent.click(checkbox);

    expect(mockToggle).toHaveBeenCalledTimes(1);
    expect(mockToggle).toHaveBeenCalledWith('1');
  });

  it('should delete todo when delete button is clicked', () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    const deleteButton = screen.getByTestId('todo-delete-1');
    fireEvent.click(deleteButton);

    expect(mockDelete).toHaveBeenCalledTimes(1);
    expect(mockDelete).toHaveBeenCalledWith('1');
  });

  it('should enter edit mode when text is clicked', async () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    const textElement = screen.getByTestId('todo-text-1');
    fireEvent.click(textElement);

    await waitFor(() => {
      expect(screen.getByTestId('todo-edit-input-1')).toBeInTheDocument();
    });
  });

  it('should save edit on blur', async () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    const textElement = screen.getByTestId('todo-text-1');
    fireEvent.click(textElement);

    await waitFor(() => {
      expect(screen.getByTestId('todo-edit-input-1')).toBeInTheDocument();
    });

    const editInput = screen.getByTestId('todo-edit-input-1') as HTMLInputElement;
    fireEvent.change(editInput, { target: { value: 'Updated text' } });
    fireEvent.blur(editInput);

    await waitFor(() => {
      expect(mockEdit).toHaveBeenCalledWith('1', 'Updated text');
    });
  });

  it('should save edit on Enter key', async () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    const textElement = screen.getByTestId('todo-text-1');
    fireEvent.click(textElement);

    await waitFor(() => {
      expect(screen.getByTestId('todo-edit-input-1')).toBeInTheDocument();
    });

    const editInput = screen.getByTestId('todo-edit-input-1') as HTMLInputElement;
    fireEvent.change(editInput, { target: { value: 'Updated text' } });
    fireEvent.keyDown(editInput, { key: 'Enter' });

    await waitFor(() => {
      expect(mockEdit).toHaveBeenCalledWith('1', 'Updated text');
    });
  });

  it('should cancel edit on Escape key', async () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoItem
        todo={mockTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    const textElement = screen.getByTestId('todo-text-1');
    fireEvent.click(textElement);

    await waitFor(() => {
      expect(screen.getByTestId('todo-edit-input-1')).toBeInTheDocument();
    });

    const editInput = screen.getByTestId('todo-edit-input-1') as HTMLInputElement;
    fireEvent.change(editInput, { target: { value: 'Changed text' } });
    fireEvent.keyDown(editInput, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.getByTestId('todo-text-1')).toBeInTheDocument();
    });

    expect(mockEdit).not.toHaveBeenCalled();
  });

  it('should show completed style when todo is completed', () => {
    const completedTodo: Todo = { ...mockTodo, completed: true };
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoItem
        todo={completedTodo}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    const checkbox = screen.getByTestId('todo-checkbox-1') as HTMLInputElement;
    expect(checkbox.checked).toBe(true);

    const textElement = screen.getByTestId('todo-text-1');
    expect(textElement).toHaveClass('line-through');
  });
});
