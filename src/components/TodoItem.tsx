import { useState, useEffect, useRef } from 'react';
import { Todo } from '../types/todo';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isEditing]);

  const handleEdit = () => {
    if (isEditing) {
      if (editText.trim() && editText !== todo.text) {
        onEdit(todo.id, editText);
      } else {
        setEditText(todo.text);
      }
      setIsEditing(false);
    } else {
      setIsEditing(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`flex items-center gap-3 p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors ${
        todo.completed ? 'bg-gray-50' : 'bg-white'
      }`}
      data-testid={`todo-item-${todo.id}`}
    >
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        className="w-5 h-5 text-blue-500 rounded focus:ring-2 focus:ring-blue-500 cursor-pointer"
        data-testid={`todo-checkbox-${todo.id}`}
      />
      {isEditing ? (
        <input
          ref={inputRef}
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onBlur={handleEdit}
          onKeyDown={handleKeyDown}
          className="flex-1 px-2 py-1 border border-blue-500 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-800"
          data-testid={`todo-edit-input-${todo.id}`}
        />
      ) : (
        <span
          onClick={handleEdit}
          className={`flex-1 cursor-pointer ${
            todo.completed
              ? 'line-through text-gray-400'
              : 'text-gray-800'
          }`}
          data-testid={`todo-text-${todo.id}`}
        >
          {todo.text}
        </span>
      )}
      <button
        onClick={() => onDelete(todo.id)}
        className="px-3 py-1 text-red-500 hover:bg-red-50 rounded focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
        data-testid={`todo-delete-${todo.id}`}
        aria-label="Delete todo"
      >
        Delete
      </button>
    </div>
  );
}
