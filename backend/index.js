const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  port: 3307,
  user: 'root',
  password: '2334',
  database: 'attendance_tracker'
});

db.connect((err) => {
  if (err) {
    console.error('Could not connect to MySQL database', err);
    process.exit(1);
  } else {
    console.log('Connected to MySQL database.');
  }
});


const initSql = `CREATE TABLE IF NOT EXISTS Attendance (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employeeName VARCHAR(255) NOT NULL,
  employeeID VARCHAR(50) NOT NULL,
  date DATE NOT NULL,
  status ENUM('Present', 'Absent') NOT NULL
);`;
db.query(initSql, (err) => {
  if (err) {
    console.error('Failed to create Attendance table', err);
  } else {
    console.log('Attendance table ready.');
  }
});

app.post('/api/attendance', (req, res) => {
  try {
    const { employeeName, employeeID, date, status } = req.body;
    if (!employeeName || !employeeID || !date || !status) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    if (!['Present','Absent'].includes(status)) {
      return res.status(400).json({ error: 'Status must be Present or Absent.' });
    }
    const sql = 'INSERT INTO Attendance (employeeName, employeeID, date, status) VALUES (?,?,?,?)';
    db.query(sql, [employeeName, employeeID, date, status], (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Database insertion failed.' });
      }
      
      res.status(201).json({ id: result.insertId });
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});


app.get('/api/attendance', (req, res) => {
  try {
    const { date, q } = req.query;
    let sql = 'SELECT * FROM Attendance';
    const params = [];
    const conditions = [];
    if (date) {
      conditions.push('date = ?');
      params.push(date);
    }
    if (q) {
      conditions.push('(employeeName LIKE ? OR employeeID LIKE ?)');
      params.push(`%${q}%`, `%${q}%`);
    }
    if (conditions.length) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }
    sql += ' ORDER BY date DESC, id DESC';
    db.query(sql, params, (err, rows) => {
      if (err) {
        console.error(err);
        return res.status(500).json({ error: 'Failed to retrieve data.' });
      }
      res.json(rows);
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error.' });
  }
});


app.delete('/api/attendance/:id', (req, res) => {
  const id = req.params.id;
  db.query('DELETE FROM Attendance WHERE id = ?', [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete.' });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Record not found.' });
    }
    res.json({ deletedId: id });
  });
});


app.get('/', (req, res) => {
  res.send('Attendance Tracker API is running.');
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
