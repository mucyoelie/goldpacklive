import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div
      className="page-enter"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 5vw',
        paddingTop: 80,
        background: 'var(--bg)',
      }}
    >
      <div style={{ fontSize: 80, marginBottom: 24 }}>🔌</div>
      <h1
        className="page-title"
        style={{ marginBottom: 16 }}
      >
        404 — Page Not Found
      </h1>
      <p
        className="subtitle"
        style={{ margin: '0 auto 32px' }}
      >
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/" className="btn btn-primary">
        ← Back to Home
      </Link>
    </div>
  );
}
