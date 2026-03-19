import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { logout } from '../features/authSlice';

interface PermissionDeniedProps {
  requiredRole?: string;
}

export default function PermissionDenied({ requiredRole = 'admin' }: PermissionDeniedProps) {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #f5f3f0 0%, #e8e6e1 100%)',
        fontFamily: "var(--font-body, 'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif)",
        padding: '1.5rem',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: 600 }}>
        {/* 🔒 Icon */}
        <div
          style={{
            fontSize: '4rem',
            marginBottom: '1.5rem',
            animation: 'pulse 2s infinite',
          }}
        >
          🔒
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: 700,
            color: '#d32f2f',
            marginBottom: '1rem',
            fontFamily: "var(--font-heading, 'Fraunces', Georgia, serif)",
          }}
        >
          Permission Denied
        </h1>

        {/* Error Message */}
        <p
          style={{
            fontSize: '1.1rem',
            color: '#666',
            marginBottom: '0.5rem',
            lineHeight: 1.6,
          }}
        >
          Use the correct Credentials!
        </p>

        {/* Role Information */}
        <p
          style={{
            fontSize: '0.95rem',
            color: '#999',
            marginBottom: '2rem',
            backgroundColor: '#fff',
            padding: '1rem',
            borderRadius: '8px',
            borderLeft: '4px solid #d32f2f',
          }}
        >
          Your current role is: <strong style={{ color: '#333' }}>{user?.role || 'unknown'}</strong>
          <br />
          This dashboard is restricted to: <strong style={{ color: '#333' }}>{requiredRole}</strong> users only.
        </p>

        {/* Action Buttons */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
          }}
        >
          <button
            onClick={handleLogout}
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              fontWeight: 600,
              backgroundColor: '#d32f2f',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#b71c1c';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#d32f2f';
            }}
          >
            Logout & Try Again
          </button>

          <button
            onClick={() => window.location.href = 'https://sentineliq.example.com'}
            style={{
              padding: '0.75rem 1.5rem',
              fontSize: '1rem',
              fontWeight: 600,
              backgroundColor: '#f5f3f0',
              color: '#333',
              border: '2px solid #d32f2f',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#e8e6e1';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLButtonElement).style.backgroundColor = '#f5f3f0';
            }}
          >
            Contact Support
          </button>
        </div>

        {/* Footer */}
        <p
          style={{
            fontSize: '0.85rem',
            color: '#999',
            marginTop: '2rem',
            paddingTop: '2rem',
            borderTop: '1px solid #ddd',
          }}
        >
          If you believe you should have access, please contact your administrator.
        </p>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
      `}</style>
    </div>
  );
}
