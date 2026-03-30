import React, { useState } from 'react';

const TodoForm = ({ onSubmit, initialTodo = null, loading = false }) => {
  const [title, setTitle] = useState(initialTodo?.title || '');
  const [description, setDescription] = useState(initialTodo?.description || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('Please enter a title');
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
    });

    // Clear form only if it's a new todo (not editing)
    if (!initialTodo) {
      setTitle('');
      setDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.formGroup}>
        <label htmlFor="title" style={styles.label}>📌 Title <span style={{color: '#ef4444'}}>*</span></label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter todo title"
          disabled={loading}
          style={styles.input}
          onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1), 0 0 0 1px #667eea'}
          onBlur={(e) => e.target.style.boxShadow = 'none'}
        />
      </div>

      <div style={styles.formGroup}>
        <label htmlFor="description" style={styles.label}>📝 Description</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter todo description (optional)"
          disabled={loading}
          style={styles.textarea}
          rows="4"
          onFocus={(e) => e.target.style.boxShadow = '0 0 0 3px rgba(102, 126, 234, 0.1), 0 0 0 1px #667eea'}
          onBlur={(e) => e.target.style.boxShadow = 'none'}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        style={{
          ...styles.submitBtn,
          opacity: loading ? 0.6 : 1,
          cursor: loading ? 'not-allowed' : 'pointer',
        }}
      >
        {loading ? '⏳ Saving...' : initialTodo ? '✏️ Update Todo' : '➕ Add Todo'}
      </button>
    </form>
  );
};

const styles = {
  form: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: '30px',
    borderRadius: '15px',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    marginBottom: '25px',
    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
    backdropFilter: 'blur(10px)',
    animation: 'slideDown 0.4s ease',
  },
  formGroup: {
    marginBottom: '20px',
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '700',
    fontSize: '14px',
    color: '#2c3e50',
    letterSpacing: '0.5px',
  },
  input: {
    width: '100%',
    padding: '12px 15px',
    fontSize: '15px',
    border: '2px solid #e5e7eb',
    borderRadius: '10px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    transition: 'all 0.3s ease',
    backgroundColor: '#f9fafb',
  },
  textarea: {
    width: '100%',
    padding: '12px 15px',
    fontSize: '15px',
    border: '2px solid #e5e7eb',
    borderRadius: '10px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    resize: 'vertical',
    transition: 'all 0.3s ease',
    backgroundColor: '#f9fafb',
    minHeight: '120px',
  },
  submitBtn: {
    width: '100%',
    padding: '14px',
    fontSize: '16px',
    fontWeight: '700',
    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
};

export default TodoForm;
