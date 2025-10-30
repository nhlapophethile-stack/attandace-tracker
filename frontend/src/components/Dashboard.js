import React, { useEffect, useState } from 'react';

const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';

export default function Dashboard(){
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [dateFilter, setDateFilter] = useState('');
  const [query, setQuery] = useState('');
  const [message, setMessage] = useState('');

  const fetchData = async () => {
    setLoading(true);
    setMessage('');
    try {
      const params = new URLSearchParams();
      if (dateFilter) params.append('date', dateFilter);
      if (query) params.append('q', query);
      const res = await fetch(`${API_BASE}/api/attendance?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch records.');
      const data = await res.json();
      setRecords(data);
    } catch (err) {
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(()=>{ fetchData(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchData();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      const res = await fetch(`${API_BASE}/api/attendance/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed.');
      setRecords(r => r.filter(x => x.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSearch} className="controls">
        <input type="date" value={dateFilter} onChange={e=>setDateFilter(e.target.value)} className="small" />
        <input placeholder="Search name or ID" value={query} onChange={e=>setQuery(e.target.value)} className="small" />
        <button className="small" type="submit">Filter</button>
        <button type="button" className="small" onClick={()=>{ setDateFilter(''); setQuery(''); fetchData(); }}>Clear</button>
      </form>

      {loading ? <p>Loading...</p> : (
        <>
          {message && <p className="small">{message}</p>}
          <table className="table">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Employee ID</th><th>Date</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr><td colSpan="6">No records found.</td></tr>
              ) : records.map(r => (
                <tr key={r.id}>
                  <td>{r.id}</td>
                  <td>{r.employeeName}</td>
                  <td>{r.employeeID}</td>
                  <td>{r.date}</td>
                  <td>{r.status}</td>
                  <td><button onClick={()=>handleDelete(r.id)}>Delete</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
