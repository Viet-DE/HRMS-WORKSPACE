import React, { useEffect, useState, useContext } from 'react';
import api from '../api/axiosInstance';
import { Employee } from '../types';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export const Employees = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const navigate = useNavigate();
  const auth = useContext(AuthContext);
  const isAdmin = auth?.user?.role === 'ROLE_ADMIN';

  // --- STATE CHO FORM THÊM MỚI ---
  const [type, setType] = useState<'LECTURER' | 'ADMINSTAFF'>('LECTURER');
  const [formData, setFormData] = useState({
    name: '', email: '', employeeCode: '', dob: '', gender: 'Nam',
    address: '', phone: '', hireDate: '', baseSalary: 10000000,
    department: '', title: 'Giảng viên', courses: '', position: 'Chuyên viên'
  });

  // --- STATE CHO BỘ LỌC (POLYMORPHIC FILTER) ---
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterDept, setFilterDept] = useState<string>('');
  const [filterTitle, setFilterTitle] = useState<string>('ALL');
  const [filterPosition, setFilterPosition] = useState<string>('');

  const fetchEmployees = async () => {
    try {
      const response = await api.get('/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error("Failed to fetch employees", error);
    }
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Employee = {
      type, ...formData, password: 'password123',
      courses: type === 'LECTURER' ? formData.courses.split(',').map(c => c.trim()) : [],
      title: type === 'LECTURER' ? formData.title : undefined,
      position: type === 'ADMINSTAFF' ? formData.position : undefined,
    };
    
    try {
      await api.post('/employees', payload);
      fetchEmployees(); 
      alert('Thêm nhân viên thành công!');
    } catch (error: any) {
      if (error.response?.data?.message) {
        alert(`❌ Hệ thống từ chối: ${error.response.data.message}`);
      } else {
        alert(`❌ Lỗi: ${error.message || "Không xác định"}`);
      }
    }
  };

  // --- LOGIC LỌC ĐA HÌNH (POLYMORPHIC FILTERING) ---
  const filteredEmployees = employees.filter(emp => {
    // 1. Lọc theo Phân loại (Type)
    if (filterType !== 'ALL' && emp.type !== filterType) return false;
    
    // 2. Lọc theo Khoa/Phòng (Department) - Tìm kiếm tương đối
    if (filterDept && !emp.department?.toLowerCase().includes(filterDept.toLowerCase())) return false;
    
    // 3. Lọc riêng cho Giảng Viên (Theo chức danh)
    if (filterType === 'LECTURER' && filterTitle !== 'ALL' && emp.title !== filterTitle) return false;

    // 4. Lọc riêng cho Hành Chính (Theo vị trí)
    if (filterType === 'ADMINSTAFF' && filterPosition && !emp.position?.toLowerCase().includes(filterPosition.toLowerCase())) return false;

    return true;
  });

  return (
    <div style={{ padding: '40px', maxWidth: '1400px', margin: '0 auto' }}>
      <button onClick={() => navigate('/dashboard')} style={{ marginBottom: '20px', padding: '8px 12px', cursor: 'pointer' }}>&larr; Về Dashboard</button>
      <h2>Hệ thống Quản lý Nhân sự (Polymorphic View)</h2>
      
      {/* 1. FORM NHẬP LIỆU (CHỈ DÀNH CHO ADMIN) */}
      {isAdmin && (
        <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', marginBottom: '30px' }}>
          <h3 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Thêm mới Nhân sự</h3>
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginTop: '15px' }}>
            
            <div style={{ gridColumn: 'span 3' }}>
              <label style={{ fontWeight: 'bold', marginRight: '10px' }}>Phân loại: </label>
              <select value={type} onChange={e => setType(e.target.value as any)} style={{ padding: '8px', width: '30%' }}>
                <option value="LECTURER">Giảng viên (Lecturer)</option>
                <option value="ADMINSTAFF">Nhân viên Hành chính (AdminStaff)</option>
              </select>
            </div>
            
            <input name="name" placeholder="Họ và Tên" onChange={handleChange} required style={{ padding: '8px' }} />
            <input name="email" type="email" placeholder="Email trường" onChange={handleChange} required style={{ padding: '8px' }} />
            <input name="employeeCode" placeholder="Mã NV (VD: NV-01)" onChange={handleChange} required style={{ padding: '8px' }} />
            <input name="phone" placeholder="Số điện thoại" onChange={handleChange} required style={{ padding: '8px' }} />
            <input name="address" placeholder="Địa chỉ" onChange={handleChange} required style={{ padding: '8px' }} />
            <select name="gender" onChange={handleChange} style={{ padding: '8px' }}><option value="Nam">Nam</option><option value="Nữ">Nữ</option></select>
            
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}><label>Ngày sinh:</label><input name="dob" type="date" onChange={handleChange} required style={{ padding: '8px', flex: 1 }} /></div>
            <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}><label>Vào làm:</label><input name="hireDate" type="date" onChange={handleChange} required style={{ padding: '8px', flex: 1 }} /></div>
            <input name="baseSalary" type="number" placeholder="Lương cơ bản" onChange={handleChange} value={formData.baseSalary} required style={{ padding: '8px' }} />
            <input name="department" placeholder="Khoa / Phòng ban" onChange={handleChange} required style={{ padding: '8px' }} />

            {/* Thuộc tính Đa hình khi Thêm */}
            {type === 'LECTURER' ? (
              <>
                <select name="title" onChange={handleChange} style={{ padding: '8px' }}>
                  <option value="Giảng viên">Giảng viên</option><option value="Phó Giáo sư">Phó Giáo sư</option><option value="Giáo sư">Giáo sư</option>
                </select>
                <input name="courses" placeholder="Các môn dạy (cách bằng dấu phẩy)" onChange={handleChange} required style={{ padding: '8px' }} />
              </>
            ) : (
              <input name="position" placeholder="Vị trí (VD: Kế toán)" onChange={handleChange} required style={{ padding: '8px', gridColumn: 'span 2' }} />
            )}

            <button type="submit" style={{ gridColumn: 'span 3', padding: '12px', background: '#0056b3', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
              Lưu vào Cơ sở dữ liệu
            </button>
          </form>
        </div>
      )}

      {/* 2. BỘ LỌC ĐA HÌNH (POLYMORPHIC FILTER) */}
      <div style={{ background: '#e9ecef', padding: '15px 20px', borderRadius: '8px', marginBottom: '20px', display: 'flex', gap: '15px', flexWrap: 'wrap', alignItems: 'center' }}>
        <strong style={{ minWidth: '100px' }}>🔍 Lọc dữ liệu:</strong>
        
        <select value={filterType} onChange={e => { setFilterType(e.target.value); setFilterTitle('ALL'); setFilterPosition(''); }} style={{ padding: '8px', borderRadius: '4px' }}>
          <option value="ALL">-- Tất cả Phân loại --</option>
          <option value="LECTURER">Chỉ Giảng viên</option>
          <option value="ADMINSTAFF">Chỉ Hành chính</option>
        </select>

        <input type="text" placeholder="Nhập Khoa / Phòng ban..." value={filterDept} onChange={e => setFilterDept(e.target.value)} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />

        {/* Render Filter động dựa trên Type */}
        {filterType === 'LECTURER' && (
          <select value={filterTitle} onChange={e => setFilterTitle(e.target.value)} style={{ padding: '8px', borderRadius: '4px' }}>
            <option value="ALL">-- Tất cả Chức danh --</option>
            <option value="Giảng viên">Giảng viên</option>
            <option value="Phó Giáo sư">Phó Giáo sư</option>
            <option value="Giáo sư">Giáo sư</option>
          </select>
        )}

        {filterType === 'ADMINSTAFF' && (
          <input type="text" placeholder="Nhập Vị trí..." value={filterPosition} onChange={e => setFilterPosition(e.target.value)} style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }} />
        )}
      </div>

      {/* 3. BẢNG HIỂN THỊ TOÀN BỘ THÔNG TIN */}
      <div style={{ background: 'white', padding: '20px', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1200px' }}>
          <thead>
            <tr style={{ background: '#343a40', color: 'white' }}>
              <th style={{ padding: '12px' }}>Mã NV</th>
              <th style={{ padding: '12px' }}>Họ Tên</th>
              <th style={{ padding: '12px' }}>Liên hệ</th>
              <th style={{ padding: '12px' }}>Cá nhân</th>
              <th style={{ padding: '12px' }}>Công việc</th>
              <th style={{ padding: '12px' }}>Lương CB</th>
              <th style={{ padding: '12px' }}>Đặc thù (Đa hình)</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.length > 0 ? filteredEmployees.map(emp => (
              <tr key={emp.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>{emp.employeeCode}</td>
                <td style={{ padding: '12px' }}>
                  <div>{emp.name}</div>
                  <div style={{ fontSize: '0.85em', color: emp.type === 'LECTURER' ? '#0056b3' : '#28a745', fontWeight: 'bold', marginTop: '4px' }}>
                    {emp.type === 'LECTURER' ? '🎓 Giảng viên' : '🏢 Hành chính'}
                  </div>
                </td>
                <td style={{ padding: '12px', fontSize: '0.9em' }}>
                  <div>📧 {emp.email}</div>
                  <div>📞 {emp.phone}</div>
                </td>
                <td style={{ padding: '12px', fontSize: '0.9em' }}>
                  <div>{emp.gender} | {new Date(emp.dob).toLocaleDateString('vi-VN')}</div>
                  <div>🏠 {emp.address}</div>
                </td>
                <td style={{ padding: '12px', fontSize: '0.9em' }}>
                  <div><strong>{emp.department}</strong></div>
                  <div>Vào làm: {new Date(emp.hireDate).toLocaleDateString('vi-VN')}</div>
                </td>
                <td style={{ padding: '12px', color: '#d9534f', fontWeight: 'bold' }}>
                  {emp.baseSalary?.toLocaleString('vi-VN')} đ
                </td>
                <td style={{ padding: '12px', fontSize: '0.9em', background: '#f8f9fa' }}>
                  {emp.type === 'LECTURER' ? (
                    <>
                      <div><strong>C.Danh:</strong> {emp.title}</div>
                      <div><strong>Môn:</strong> {emp.courses?.join(', ')}</div>
                    </>
                  ) : (
                    <div><strong>Vị trí:</strong> {emp.position}</div>
                  )}
                </td>
              </tr>
            )) : (
              <tr><td colSpan={7} style={{ textAlign: 'center', padding: '20px', color: '#6c757d' }}>Không tìm thấy nhân viên nào khớp với bộ lọc!</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};