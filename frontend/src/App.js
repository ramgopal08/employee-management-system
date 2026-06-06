import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:8080/api';

function App() {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editEmployee, setEditEmployee] = useState(null);
  const [stats, setStats] = useState({});
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', department: '', designation: '', salary: '', phone: '' });

  const fetchEmployees = async () => {
    const url = search
      ? `${API}/employees/search?query=${search}&page=${page}&size=10`
      : `${API}/employees?page=${page}&size=10`;
    const res = await axios.get(url);
    setEmployees(res.data.content);
    setTotalPages(res.data.totalPages);
  };

  const fetchStats = async () => {
    const res = await axios.get(`${API}/employees/stats`);
    setStats(res.data);
  };

  useEffect(() => { fetchEmployees(); fetchStats(); }, [page, search]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editEmployee) {
      await axios.put(`${API}/employees/${editEmployee.id}`, form);
    } else {
      await axios.post(`${API}/employees`, form);
    }
    setShowForm(false); setEditEmployee(null);
    setForm({ firstName: '', lastName: '', email: '', department: '', designation: '', salary: '', phone: '' });
    fetchEmployees(); fetchStats();
  };

  const handleEdit = (emp) => { setEditEmployee(emp); setForm(emp); setShowForm(true); };
  const handleDelete = async (id) => { if (window.confirm('Delete employee?')) { await axios.delete(`${API}/employees/${id}`); fetchEmployees(); fetchStats(); } };

  const inputStyle = { width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #ddd', marginBottom: '10px', boxSizing: 'border-box' };

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '1100px', margin: '0 auto', padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h1 style={{ margin: 0, fontSize: '24px' }}>Employee Management System</h1>
        <button onClick={() => { setShowForm(true); setEditEmployee(null); }} style={{ padding: '10px 20px', background: '#1a73e8', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>+ Add Employee</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', marginBottom: '24px' }}>
        {[['Total Employees', stats.total, '#1a73e8'], ['Active', stats.active, '#34a853'], ['Inactive', stats.inactive, '#ea4335']].map(([label, val, color]) => (
          <div key={label} style={{ background: '#fff', border: '1px solid #eee', borderRadius: '8px', padding: '20px', textAlign: 'center' }}>
            <p style={{ margin: 0, color: '#666', fontSize: '13px' }}>{label}</p>
            <h2 style={{ margin: '4px 0 0', color, fontSize: '32px' }}>{val ?? '...'}</h2>
          </div>
        ))}
      </div>

      <input placeholder="Search by name..." value={search} onChange={e => { setSearch(e.target.value); setPage(0); }}
        style={{ ...inputStyle, marginBottom: '16px', width: '300px' }} />

      <table style={{ width: '100%', borderCollapse: 'collapse', background: '#fff', borderRadius: '8px', overflow: 'hidden', border: '1px solid #eee' }}>
        <thead style={{ background: '#f5f5f5' }}>
          <tr>{['Name', 'Email', 'Department', 'Designation', 'Salary', 'Status', 'Actions'].map(h => (
            <th key={h} style={{ padding: '12px', textAlign: 'left', fontSize: '13px', fontWeight: '600' }}>{h}</th>
          ))}</tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp.id} style={{ borderTop: '1px solid #eee' }}>
              <td style={{ padding: '12px' }}>{emp.firstName} {emp.lastName}</td>
              <td style={{ padding: '12px', fontSize: '13px' }}>{emp.email}</td>
              <td style={{ padding: '12px' }}>{emp.department}</td>
              <td style={{ padding: '12px' }}>{emp.designation}</td>
              <td style={{ padding: '12px' }}>₹{Number(emp.salary).toLocaleString('en-IN')}</td>
              <td style={{ padding: '12px' }}>
                <span style={{ padding: '2px 8px', borderRadius: '4px', fontSize: '12px', background: emp.status === 'ACTIVE' ? '#e6f4ea' : '#fce8e6', color: emp.status === 'ACTIVE' ? '#137333' : '#a50e0e' }}>{emp.status}</span>
              </td>
              <td style={{ padding: '12px' }}>
                <button onClick={() => handleEdit(emp)} style={{ marginRight: '8px', padding: '4px 10px', borderRadius: '4px', border: '1px solid #ddd', cursor: 'pointer', background: '#fff' }}>Edit</button>
                <button onClick={() => handleDelete(emp.id)} style={{ padding: '4px 10px', borderRadius: '4px', border: '1px solid #ea4335', cursor: 'pointer', background: '#fff', color: '#ea4335' }}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
        {Array.from({ length: totalPages }, (_, i) => (
          <button key={i} onClick={() => setPage(i)} style={{ padding: '6px 12px', borderRadius: '4px', border: '1px solid #ddd', background: page === i ? '#1a73e8' : '#fff', color: page === i ? '#fff' : '#333', cursor: 'pointer' }}>{i + 1}</button>
        ))}
      </div>

      {showForm && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: '#fff', padding: '32px', borderRadius: '12px', width: '480px', maxWidth: '90vw' }}>
            <h2 style={{ marginTop: 0 }}>{editEmployee ? 'Edit Employee' : 'Add Employee'}</h2>
            <form onSubmit={handleSubmit}>
              {[['firstName', 'First Name'], ['lastName', 'Last Name'], ['email', 'Email'], ['department', 'Department'], ['designation', 'Designation'], ['salary', 'Salary'], ['phone', 'Phone']].map(([key, label]) => (
                <div key={key}>
                  <label style={{ fontSize: '13px', color: '#555' }}>{label}</label>
                  <input value={form[key] || ''} onChange={e => setForm({ ...form, [key]: e.target.value })} style={inputStyle} required={['firstName', 'lastName', 'email', 'department', 'designation'].includes(key)} />
                </div>
              ))}
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button type="button" onClick={() => setShowForm(false)} style={{ padding: '10px 20px', borderRadius: '6px', border: '1px solid #ddd', cursor: 'pointer', background: '#fff' }}>Cancel</button>
                <button type="submit" style={{ padding: '10px 20px', borderRadius: '6px', border: 'none', background: '#1a73e8', color: '#fff', cursor: 'pointer', fontWeight: 'bold' }}>
                  {editEmployee ? 'Update' : 'Add'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
