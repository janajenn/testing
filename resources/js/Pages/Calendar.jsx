import React, { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/inertia-react';
import { Inertia } from '@inertiajs/inertia';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';

export default function Calendar() {
  const { tasks } = usePage().props;
  const [allTasks, setAllTasks] = useState(tasks);
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // Refresh tasks every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      Inertia.reload({ only: ['tasks'], preserveScroll: true, preserveState: true });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setAllTasks(tasks);
  }, [tasks]);

  // Group tasks by date
  const groupedTasks = allTasks.reduce((acc, task) => {
    const date = task.due_date;
    if (!acc[date]) acc[date] = [];
    acc[date].push(task);
    return acc;
  }, {});

  // Create event per date with task count
  const events = Object.entries(groupedTasks).map(([date, tasks]) => ({
    title: `${tasks.length} task${tasks.length > 1 ? 's' : ''}`,
    date,
    allDay: true,
  }));

  const handleDateClick = (info) => {
    const tasksForDate = groupedTasks[info.dateStr] || [];
    setSelectedTasks(tasksForDate);
    setShowModal(true);
  };

  // Customize how events are displayed on the calendar
  const renderEventContent = (eventInfo) => {
    return (
      <div style={{
        border: '2px solid #007BFF',
        borderRadius: '4px',
        backgroundColor: '#e6f0ff',
        padding: '2px',
        textAlign: 'center',
        fontSize: '12px',
        color: '#003c7c'
      }}>
        {eventInfo.event.title}
      </div>
    );
  };

  return (
    <div style={{ padding: '30px' }}>
      <h1 style={{ fontSize: '30px', marginBottom: '20px' }}>📅 Calendar View</h1>

      <FullCalendar
  plugins={[dayGridPlugin, interactionPlugin]}
  initialView="dayGridMonth"
  events={events}
  dateClick={handleDateClick}
  height="auto"
  dayCellDidMount={(args) => {
  const dateStr = args.date.toLocaleDateString('en-CA'); // ✅ Local YYYY-MM-DD
  if (groupedTasks[dateStr]) {
    args.el.style.border = '2px solid #007bff';
    args.el.style.borderRadius = '6px';
  }
}}
/>

      {showModal && (
        <div style={modalStyles.overlay} onClick={() => setShowModal(false)}>
          <div
            style={modalStyles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <h2>📝 Tasks Due</h2>
            {selectedTasks.length ? (
              <ul>
                {selectedTasks.map(task => (
                  <li key={task.id}>
                    <strong>{task.title}</strong>: {task.description || 'No description'}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No tasks on this day.</p>
            )}
            <button onClick={() => setShowModal(false)} style={modalStyles.closeBtn}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

const modalStyles = {
  overlay: {
    position: 'fixed',
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 9999,
  },
  modal: {
    backgroundColor: '#fff',
    padding: '24px',
    borderRadius: '10px',
    width: '400px',
    maxHeight: '80vh',
    overflowY: 'auto',
    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)',
    zIndex: 10000,
  },
  closeBtn: {
    marginTop: '20px',
    backgroundColor: '#ffc107',
    color: '#000',
    padding: '8px 16px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
};
