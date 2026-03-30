import React from 'react';

const TodoItem = ({ todo, onToggle, onEdit, onDelete }) => {
  const handleToggle = () => {
    onToggle(todo.id);
  };

  const handleEdit = () => {
    onEdit(todo.id);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDelete(todo.id);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={handleToggle}
          style={styles.checkbox}
        />
        <div style={styles.textContainer}>
          <h3 style={{
            ...styles.title,
            textDecoration: todo.completed ? 'line-through' : 'none',
            opacity: todo.completed ? 0.6 : 1,
          }}>{todo.title}</h3>
          {todo.description && (
            <p style={{
              ...styles.description,
              opacity: todo.completed ? 0.6 : 0.8,
            }}>{todo.description}</p>
          )}
          <small style={styles.date}>{formatDate(todo.createdAt)}</small>
        </div>
      </div>
      <div style={styles.actions}>
        <button onClick={handleEdit} style={styles.editBtn}>✏️ Edit</button>
        <button onClick={handleDelete} style={styles.deleteBtn}>🗑️ Delete</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: '18px',
    marginBottom: '15px',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '12px',
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
    animation: 'slideUp 0.4s ease',
  },
  content: {
    display: 'flex',
    gap: '15px',
    flex: 1,
  },
  checkbox: {
    width: '24px',
    height: '24px',
    marginTop: '2px',
    cursor: 'pointer',
    accentColor: '#667eea',
  },
  textContainer: {
    flexGrow: 1,
  },
  title: {
    margin: '0 0 8px 0',
    fontSize: '17px',
    fontWeight: '700',
    color: '#2c3e50',
    letterSpacing: '0.3px',
  },
  description: {
    margin: '8px 0',
    fontSize: '15px',
    color: '#5a6c7d',
    lineHeight: '1.5',
  },
  date: {
    color: '#8b98a8',
    fontSize: '13px',
    marginTop: '6px',
    fontStyle: 'italic',
  },
  actions: {
    display: 'flex',
    gap: '10px',
    marginLeft: '12px',
  },
  editBtn: {
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: '600',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(16, 185, 129, 0.3)',
  },
  deleteBtn: {
    padding: '8px 16px',
    fontSize: '13px',
    fontWeight: '600',
    backgroundColor: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(239, 68, 68, 0.3)',
  },
};

export default TodoItem;
