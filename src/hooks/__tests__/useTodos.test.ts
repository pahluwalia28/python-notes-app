import { describe, it, expect, beforeEach, vi } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useTodos } from '../useTodos';

// Mock localStorage
const localStorageMock = (() => {
  let store: Record<string, string> = {};

  return {
    getItem: (key: string) => store[key] || null,
    setItem: (key: string, value: string) => {
      store[key] = value.toString();
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

describe('useTodos', () => {
  beforeEach(() => {
    localStorageMock.clear();
  });

  it('should initialize with empty todos', () => {
    const { result } = renderHook(() => useTodos());

    expect(result.current.todos).toEqual([]);
    expect(result.current.activeTodoCount).toBe(0);
    expect(result.current.completedTodoCount).toBe(0);
  });

  it('should add a new todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Test todo');
    });

    expect(result.current.allTodos).toHaveLength(1);
    expect(result.current.allTodos[0].text).toBe('Test todo');
    expect(result.current.allTodos[0].completed).toBe(false);
    expect(result.current.activeTodoCount).toBe(1);
  });

  it('should not add empty todos', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('   ');
    });

    expect(result.current.allTodos).toHaveLength(0);
  });

  it('should toggle todo completion', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Test todo');
    });

    const todoId = result.current.allTodos[0].id;

    act(() => {
      result.current.toggleTodo(todoId);
    });

    expect(result.current.allTodos[0].completed).toBe(true);
    expect(result.current.activeTodoCount).toBe(0);
    expect(result.current.completedTodoCount).toBe(1);

    act(() => {
      result.current.toggleTodo(todoId);
    });

    expect(result.current.allTodos[0].completed).toBe(false);
    expect(result.current.activeTodoCount).toBe(1);
    expect(result.current.completedTodoCount).toBe(0);
  });

  it('should delete a todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Todo 1');
      result.current.addTodo('Todo 2');
    });

    const todoId = result.current.allTodos[0].id;

    act(() => {
      result.current.deleteTodo(todoId);
    });

    expect(result.current.allTodos).toHaveLength(1);
    expect(result.current.allTodos[0].text).toBe('Todo 2');
  });

  it('should edit a todo', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Original text');
    });

    const todoId = result.current.allTodos[0].id;

    act(() => {
      result.current.editTodo(todoId, 'Updated text');
    });

    expect(result.current.allTodos[0].text).toBe('Updated text');
  });

  it('should not edit todo with empty text', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Original text');
    });

    const todoId = result.current.allTodos[0].id;
    const originalText = result.current.allTodos[0].text;

    act(() => {
      result.current.editTodo(todoId, '   ');
    });

    expect(result.current.allTodos[0].text).toBe(originalText);
  });

  it('should clear completed todos', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Todo 1');
      result.current.addTodo('Todo 2');
      result.current.addTodo('Todo 3');
    });

    const todo1Id = result.current.allTodos[0].id;
    const todo2Id = result.current.allTodos[1].id;

    act(() => {
      result.current.toggleTodo(todo1Id);
      result.current.toggleTodo(todo2Id);
    });

    expect(result.current.completedTodoCount).toBe(2);

    act(() => {
      result.current.clearCompleted();
    });

    expect(result.current.allTodos).toHaveLength(1);
    expect(result.current.allTodos[0].completed).toBe(false);
    expect(result.current.completedTodoCount).toBe(0);
  });

  it('should filter todos correctly', () => {
    const { result } = renderHook(() => useTodos());

    act(() => {
      result.current.addTodo('Active 1');
      result.current.addTodo('Active 2');
      result.current.addTodo('Completed 1');
    });

    const completedId = result.current.allTodos[2].id;

    act(() => {
      result.current.toggleTodo(completedId);
    });

    expect(result.current.todos).toHaveLength(3);

    act(() => {
      result.current.setFilter('active');
    });

    expect(result.current.todos).toHaveLength(2);
    expect(result.current.todos.every((todo) => !todo.completed)).toBe(true);

    act(() => {
      result.current.setFilter('completed');
    });

    expect(result.current.todos).toHaveLength(1);
    expect(result.current.todos[0].completed).toBe(true);

    act(() => {
      result.current.setFilter('all');
    });

    expect(result.current.todos).toHaveLength(3);
  });
});
