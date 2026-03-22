import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Dashboard = () => {
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    auth?.logout();
    navigate('/login');
  };

  return (
    <div style={{ padding: '40px', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #ddd', paddingBottom: '20px' }}>
        <h1>University HRMS Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: '8px 16px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Logout</button>
      </div>

      <div style={{ marginTop: '20px', padding: '20px', background: 'white', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
        <h3>Welcome, {auth?.user?.email}</h3>
        <p>Your current access level is: <strong>{auth?.user?.role}</strong></p>
      </div>

      {/* Hiển thị nút cho CẢ HAI role, nhưng đổi chữ tùy theo role */}
      <div style={{ marginTop: '20px', display: 'flex', gap: '15px' }}>
        <button onClick={() => navigate('/employees')} style={{ padding: '15px 20px', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '16px' }}>
          {auth?.user?.role === 'ROLE_ADMIN' ? 'Quản lý Nhân sự (Admin)' : 'Xem danh sách Nhân viên'}
        </button>
      </div>
    </div>
  );
};