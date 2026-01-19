import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TodoList } from '../TodoList';
import { Todo } from '../../types/todo';

const mockTodos: Todo[] = [
  {
    id: '1',
    text: 'Todo 1',
    completed: false,
    createdAt: Date.now(),
  },
  {
    id: '2',
    text: 'Todo 2',
    completed: true,
    createdAt: Date.now(),
  },
];

describe('TodoList', () => {
  it('should render empty state when no todos', () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoList
        todos={[]}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    expect(screen.getByTestId('empty-state')).toBeInTheDocument();
    expect(screen.getByTestId('empty-state')).toHaveTextContent('No todos yet');
  });

  it('should render all todos', () => {
    const mockToggle = vi.fn();
    const mockDelete = vi.fn();
    const mockEdit = vi.fn();

    render(
      <TodoList
        todos={mockTodos}
        onToggle={mockToggle}
        onDelete={mockDelete}
        onEdit={mockEdit}
      />
    );

    expect(screen.getByTestId('todo-item-1')).toBeInTheDocument();
    expect(screen.getByTestId('todo-item-2')).toBeInTheDocument();
    expect(screen.queryByTestId('empty-state')).not.toBeInTheDocument();
  });
});
