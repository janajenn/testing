import React from 'react';
import { Link } from '@inertiajs/inertia-react';

export default function Home() {
  return (
    <div style={styles.wrapper}>
      {/* Left Side Content */}
      <div style={styles.textContainer}>
        <h1 style={styles.title}>Welcome to <span style={styles.brand}>Task Tracker</span></h1>
        <h2 style={styles.subtitle}>Organize your day. Effortlessly.</h2>
        <p style={styles.description}>
          Stay on top of your daily goals by managing and tracking your tasks with a clean and easy-to-use interface.
        </p>
        <Link href="/tasks" style={styles.button}>
          Go to Task Page →
        </Link>
      </div>

      {/* Right Side Image */}
      <div style={styles.imageContainer}>
        <img src="/images/Task-cuate.png" alt="Task Illustration" style={styles.image} />
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '60px 10%',
    minHeight: '100vh',
    background: 'linear-gradient(to right, #f8fafc, #eef2f7)',
    boxSizing: 'border-box',
  },
  textContainer: {
    flex: '1 1 500px',
    maxWidth: '600px',
    marginBottom: '40px',
    textAlign: 'left',
  },
  title: {
    fontSize: '42px',
    fontWeight: 'bold',
    marginBottom: '10px',
    color: '#1e293b',
    textAlign: 'left'
  },
  brand: {
    color: '#007bff',
  },
  subtitle: {
    fontSize: '24px',
    marginBottom: '20px',
    color: '#475569',
  },
  description: {
    fontSize: '16px',
    color: '#64748b',
    lineHeight: '1.6',
    marginBottom: '30px',
  },
  button: {
    display: 'inline-block',
    backgroundColor: '#007bff',
    color: '#fff',
    padding: '14px 28px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    transition: 'background-color 0.3s ease',
  },
  imageContainer: {
    flex: '1 1 400px',
    textAlign: 'center',
  },
  image: {
    maxWidth: '100%',
    height: 'auto',
    borderRadius: '16px',
  },
};
