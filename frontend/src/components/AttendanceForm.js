import React, { useState } from 'react';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

export default function AttendanceForm() {
  const [employeeName, setEmployeeName] = useState('');
  const [employeeID, setEmployeeID] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0,10));
  const [status, setStatus] = useState('Present');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!employeeName.trim() || !employeeID.trim()) {
      setMessage('Please fill in all required fields.');
      return;
    }
    try {
      const res = await fetch(`${API_BASE}/api/attendance`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeName, employeeID, date, status })
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to add attendance.');
      }
      setMessage('Attendance recorded.');
      setEmployeeName('');
      setEmployeeID('');
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-row">
        <label>Employee Name</label>
        <input value={employeeName} onChange={e=>setEmployeeName(e.target.value)} placeholder="Full name" />
      </div>
      <div className="form-row">
        <label>Employee ID</label>
        <input value={employeeID} onChange={e=>setEmployeeID(e.target.value)} placeholder="ID" />
      </div>
      <div className="form-row">
        <label>Date</label>
        <input type="date" value={date} onChange={e=>setDate(e.target.value)} />
      </div>
      <div className="form-row">
        <label>Status</label>
        <select value={status} onChange={e=>setStatus(e.target.value)}>
          <option>Present</option>
          <option>Absent</option>
        </select>
      </div>
      <div style={{display:'flex', gap:8}}>
        <button type="submit">Submit</button>
        <button type="button" onClick={()=>{ setEmployeeName(''); setEmployeeID(''); setMessage(''); }}>Clear</button>
      </div>
      {message && <p className="small">{message}</p>}
    </form>
  );
}
