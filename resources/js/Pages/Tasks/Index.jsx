import React, { useState, useEffect } from 'react';
import { useForm, usePage } from '@inertiajs/inertia-react';
import { Inertia } from '@inertiajs/inertia';

export default function Index() {
  const { tasks, flash } = usePage().props;
  const { data, setData, post, reset } = useForm({
    title: '',
    description: '',
    due_date: '',
  });

  const [message, setMessage] = useState(flash?.success || '');
  const [editingId, setEditingId] = useState(null);
  const [editTask, setEditTask] = useState({});
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (flash && flash.success) {
      setMessage(flash.success);
      setTimeout(() => setMessage(''), 3000);
    }
  }, [flash]);

  const handleSubmit = (e) => {
    e.preventDefault();
    post('/tasks', {
      onSuccess: () => reset(),
    });
  };

  const handleEdit = (task) => {
    setEditingId(task.id);
    setEditTask(task);
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    Inertia.put(`/tasks/${editingId}`, editTask, {
      onSuccess: () => {
        setEditingId(null);
        setEditTask({});
      },
    });
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this task?')) {
      Inertia.delete(`/tasks/${id}`);
    }
  };

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <div style={styles.headerRow}>
  <h1 style={styles.header}>My Tasks</h1>
  <button onClick={() => Inertia.visit('/calendar')} style={styles.calendarBtn}>
    📅 Calendar View
  </button>
</div>

      {message && <div style={styles.flash}>{message}</div>}

      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Title"
          value={data.title}
          onChange={(e) => setData('title', e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={data.description}
          onChange={(e) => setData('description', e.target.value)}
          style={styles.input}
        />
        <input
          type="date"
          value={data.due_date}
          onChange={(e) => setData('due_date', e.target.value)}
          style={styles.input}
        />
        <button type="submit" style={styles.addBtn}>Add Task</button>
      </form>

      <input
        type="text"
        placeholder="Search task by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.cell}>Title</th>
            <th style={styles.cell}>Description</th>
            <th style={styles.cell}>Due Date</th>
            <th style={styles.cell}>Completed</th>
            <th style={styles.cell}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredTasks.map(task => (
            <tr key={task.id}>
              {editingId === task.id ? (
                <>
                  <td>
                    <input
                      type="text"
                      value={editTask.title}
                      onChange={(e) => setEditTask({ ...editTask, title: e.target.value })}
                      style={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={editTask.description}
                      onChange={(e) => setEditTask({ ...editTask, description: e.target.value })}
                      style={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      value={editTask.due_date || ''}
                      onChange={(e) => setEditTask({ ...editTask, due_date: e.target.value })}
                      style={styles.input}
                    />
                  </td>
                  <td>
                    <input
                      type="checkbox"
                      checked={editTask.completed}
                      onChange={(e) => setEditTask({ ...editTask, completed: e.target.checked })}
                    />
                  </td>
                  <td>
                    <button onClick={handleUpdate} style={styles.editBtn}>Save</button>
                    <button onClick={() => setEditingId(null)} style={styles.cancelBtn}>Cancel</button>
                  </td>
                </>
              ) : (
                <>
                  <td style={styles.cell}>{task.title}</td>
                  <td style={styles.cell}>{task.description}</td>
                  <td style={styles.cell}>{task.due_date}</td>
                  <td style={styles.cell}>{task.completed ? '✅' : '❌'}</td>
                  <td style={styles.cell}>
                    <button onClick={() => handleEdit(task)} style={styles.editBtn}>Edit</button>
                    <button onClick={() => handleDelete(task.id)} style={styles.deleteBtn}>Delete</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  page: {
    padding: '40px',
    backgroundColor: '#fff',
  },
  header: {
    fontSize: '36px',
    marginBottom: '20px',
    color: '#333',
  },
  flash: {
    backgroundColor: '#dff0d8',
    color: '#3c763d',
    padding: '10px',
    borderRadius: '5px',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    gap: '10px',
    flexWrap: 'wrap',
    marginBottom: '20px',
  },
  input: {
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontSize: '14px',
  },
  addBtn: {
    backgroundColor: '#ffc107',
    color: '#000',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  search: {
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    width: '100%',
    marginBottom: '20px',
    fontSize: '14px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '14px',
    marginTop: '20px',
  },
  editBtn: {
    backgroundColor: '#0d6efd',
    color: '#fff',
    border: 'none',
    padding: '5px 10px',
    marginRight: '5px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  cancelBtn: {
    backgroundColor: '#6c757d',
    color: '#fff',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  deleteBtn: {
    backgroundColor: '#dc3545',
    color: '#fff',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '4px',
    cursor: 'pointer',
  },

  cell: {
    textAlign: 'center',
    padding: '10px',
    borderBottom: '1px solid #ccc',
  },

  headerRow: {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginBottom: '20px',
},

calendarBtn: {
  backgroundColor: '#0d6efd',
  color: '#fff',
  padding: '8px 16px',
  border: 'none',
  borderRadius: '4px',
  cursor: 'pointer',
  fontSize: '14px',
},


};
