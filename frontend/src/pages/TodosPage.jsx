import React, { useState, useEffect } from 'react';
import { todoApi } from '../services/api';
import TodoForm from '../components/TodoForm';
import TodoItem from '../components/TodoItem';

const TodosPage = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [editTodo, setEditTodo] = useState(null);

  // Fetch todos on component mount
  useEffect(() => {
    console.log('TodosPage mounted, fetching todos...');
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('Fetching todos from API...');
      const response = await todoApi.getTodos();
      console.log('Todos fetched successfully:', response.data);
      setTodos(response.data);
    } catch (err) {
      console.error('Failed to fetch todos:', err.message, err.response?.status, err.config?.url);
      setError(`Failed to load todos: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (formData) => {
    try {
      setSaving(true);
      setError(null);
      const response = await todoApi.createTodo(formData);
      setTodos([response.data, ...todos]);
    } catch (err) {
      console.error('Failed to create todo:', err);
      setError('Failed to create todo. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleUpdateTodo = async (formData) => {
    if (!editingId) return;

    try {
      setSaving(true);
      setError(null);
      const response = await todoApi.updateTodo(editingId, formData);
      setTodos(todos.map(todo => todo.id === editingId ? response.data : todo));
      setEditingId(null);
      setEditTodo(null);
    } catch (err) {
      console.error('Failed to update todo:', err);
      setError('Failed to update todo. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleTodo = async (id) => {
    try {
      setError(null);
      const response = await todoApi.toggleTodo(id);
      setTodos(todos.map(todo => todo.id === id ? response.data : todo));
    } catch (err) {
      console.error('Failed to toggle todo:', err);
      setError('Failed to update todo. Please try again.');
    }
  };

  const handleEditTodo = (id) => {
    const todo = todos.find(t => t.id === id);
    setEditingId(id);
    setEditTodo(todo);
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTodo(null);
  };

  const handleDeleteTodo = async (id) => {
    try {
      setError(null);
      await todoApi.deleteTodo(id);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      console.error('Failed to delete todo:', err);
      setError('Failed to delete todo. Please try again.');
    }
  };

  const handleFormSubmit = (formData) => {
    if (editingId) {
      handleUpdateTodo(formData);
    } else {
      handleAddTodo(formData);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.header_h1}>✓ My Todos</h1>
        <p style={styles.headerSubtitle}>Create and manage your daily tasks</p>
      </div>

      {error && (
        <div style={styles.error}>
          {error}
          <button
            onClick={() => setError(null)}
            style={styles.closeError}
          >
            ✕
          </button>
        </div>
      )}

      <TodoForm
        onSubmit={handleFormSubmit}
        initialTodo={editTodo}
        loading={saving}
      />

      {editingId && (
        <button
          onClick={handleCancelEdit}
          style={styles.cancelBtn}
        >
          Cancel Edit
        </button>
      )}

      {loading && (
        <div style={styles.loading}>
          <p>Loading todos...</p>
        </div>
      )}

      {!loading && todos.length === 0 && (
        <div style={styles.empty}>
          <p>No todos yet. Create one to get started!</p>
        </div>
      )}

      {!loading && todos.length > 0 && (
        <div style={styles.todoList}>
          <h2 style={styles.todoList_h2}>📋 Your Tasks ({todos.length})</h2>
          <div>
            {todos.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={handleToggleTodo}
                onEdit={handleEditTodo}
                onDelete={handleDeleteTodo}
              />
            ))}
          </div>
          <div style={styles.stats}>
            <div style={styles.statsContent}>
              <span style={styles.statsLabel}>✅ Completed:</span>
              <span style={styles.statsValue}>{todos.filter(t => t.completed).length} / {todos.length}</span>
            </div>
            <div style={styles.progressBar}>
              <div style={{
                ...styles.progressFill,
                width: `${Math.round((todos.filter(t => t.completed).length / todos.length) * 100)}%`
              }}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '650px',
    margin: '0 auto',
    padding: '30px 20px',
    minHeight: '100vh',
    backgroundColor: 'transparent',
  },
  header: {
    marginBottom: '35px',
    textAlign: 'center',
    animation: 'slideDown 0.5s ease',
  },
  header_h1: {
    fontSize: '48px',
    fontWeight: '900',
    color: 'white',
    margin: '0 0 12px 0',
    textShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
    letterSpacing: '-1px',
  },
  error: {
    padding: '16px 20px',
    marginBottom: '20px',
    backgroundColor: 'rgba(239, 68, 68, 0.95)',
    border: '1px solid rgba(239, 68, 68, 0.5)',
    borderRadius: '12px',
    color: 'white',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 4px 15px rgba(239, 68, 68, 0.3)',
    animation: 'slideDown 0.3s ease',
  },
  closeError: {
    background: 'none',
    border: 'none',
    fontSize: '22px',
    cursor: 'pointer',
    color: 'white',
    transition: 'transform 0.2s ease',
    padding: '4px 8px',
  },
  loading: {
    padding: '60px 20px',
    textAlign: 'center',
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: '18px',
    fontWeight: '600',
  },
  empty: {
    padding: '60px 20px',
    textAlign: 'center',
    color: 'white',
    fontSize: '18px',
    fontWeight: '600',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: '15px',
    border: '2px dashed rgba(255, 255, 255, 0.3)',
    backdropFilter: 'blur(10px)',
    animation: 'fadeIn 0.4s ease',
  },
  todoList: {
    marginTop: '30px',
  },
  todoList_h2: {
    color: 'white',
    marginBottom: '20px',
    fontSize: '24px',
    fontWeight: '800',
    textShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
  },
  cancelBtn: {
    padding: '12px 24px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    color: 'white',
    border: '2px solid rgba(255, 255, 255, 0.3)',
    borderRadius: '10px',
    cursor: 'pointer',
    marginBottom: '20px',
    fontSize: '15px',
    fontWeight: '700',
    transition: 'all 0.3s ease',
    backdropFilter: 'blur(10px)',
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: '18px',
    margin: '0',
    fontWeight: '500',
    letterSpacing: '0.5px',
  },
  stats: {
    marginTop: '25px',
    padding: '22px 24px',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    backdropFilter: 'blur(10px)',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
  },
  statsContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '12px',
  },
  statsLabel: {
    color: 'rgba(255, 255, 255, 0.85)',
    fontSize: '15px',
    fontWeight: '700',
  },
  statsValue: {
    color: 'white',
    fontSize: '18px',
    fontWeight: '900',
  },
  progressBar: {
    width: '100%',
    height: '8px',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: '10px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #10b981 0%, #06b6d4 100%)',
    borderRadius: '10px',
    transition: 'width 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  },
};

export default TodosPage;
