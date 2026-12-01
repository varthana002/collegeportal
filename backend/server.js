const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

db.connect((err) => {
  if (err) {
    console.error('MySQL connection error:', err.message);
    return;
  }
  console.log('Connected to Clever Cloud MySQL database:', process.env.DB_NAME);
  initTables();
});

const initTables = () => {
  db.query(`
    CREATE TABLE IF NOT EXISTS students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      roll_no VARCHAR(30) UNIQUE NOT NULL,
      name VARCHAR(100) NOT NULL,
      department VARCHAR(50) NOT NULL,
      year VARCHAR(20) NOT NULL,
      email VARCHAR(100),
      phone VARCHAR(20),
      attendance INT DEFAULT 0,
      gpa DECIMAL(3,2) DEFAULT 0.00
    )
  `);

  db.query(`
    CREATE TABLE IF NOT EXISTS deleted_students (
      id INT AUTO_INCREMENT PRIMARY KEY,
      original_id INT,
      roll_no VARCHAR(30),
      name VARCHAR(100),
      department VARCHAR(50),
      year VARCHAR(20),
      email VARCHAR(100),
      phone VARCHAR(20),
      attendance INT DEFAULT 0,
      gpa DECIMAL(3,2) DEFAULT 0.00,
      deleted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.query(`
    CREATE TABLE IF NOT EXISTS events (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(150) NOT NULL,
      event_date DATE NOT NULL,
      venue VARCHAR(120),
      description TEXT
    )
  `);

  db.query(`
    CREATE TABLE IF NOT EXISTS exams (
      id INT AUTO_INCREMENT PRIMARY KEY,
      subject_code VARCHAR(30) NOT NULL,
      subject_name VARCHAR(120) NOT NULL,
      semester VARCHAR(30),
      exam_date DATE NOT NULL,
      exam_time VARCHAR(50)
    )
  `);

  db.query(`
    CREATE TABLE IF NOT EXISTS results (
      id INT AUTO_INCREMENT PRIMARY KEY,
      roll_no VARCHAR(30) NOT NULL,
      subject_code VARCHAR(30) NOT NULL,
      subject_name VARCHAR(120) NOT NULL,
      marks INT NOT NULL,
      grade VARCHAR(10) NOT NULL,
      status VARCHAR(20) NOT NULL
    )
  `);
};

app.get('/', (req, res) => {
  res.json({ message: 'College Management & Student Portal API running' });
});

// Get all active students
app.get('/api/students', (req, res) => {
  db.query('SELECT * FROM students ORDER BY id DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Get deleted / archived students
app.get('/api/students/deleted', (req, res) => {
  db.query('SELECT * FROM deleted_students ORDER BY deleted_at DESC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// Add / Register a new student
app.post('/api/students', (req, res) => {
  const rawRoll = req.body.roll_no ?? req.body.roll_number ?? '';
  const { name, department, year, email, phone, attendance, gpa } = req.body;

  const cleanRoll = String(rawRoll).trim();
  const cleanName = String(name || '').trim();
  const cleanDept = String(department || '').trim();
  const cleanYear = String(year || '').trim();

  if (!cleanRoll || !cleanName || !cleanDept || !cleanYear) {
    return res.status(400).json({
      message: 'Roll No, Name, Department, and Year are required'
    });
  }

  const sql = `
    INSERT INTO students (roll_no, name, department, year, email, phone, attendance, gpa)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      cleanRoll,
      cleanName,
      cleanDept,
      cleanYear,
      email ? String(email).trim() : null,
      phone ? String(phone).trim() : null,
      attendance !== '' && attendance !== undefined ? Number(attendance) : 0,
      gpa !== '' && gpa !== undefined ? Number(gpa) : 0
    ],
    (err, result) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ message: `Roll No "${cleanRoll}" already exists` });
        }
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({
        id: result.insertId,
        roll_no: cleanRoll,
        name: cleanName,
        department: cleanDept,
        year: cleanYear
      });
    }
  );
});

// Update / Edit student details
app.put('/api/students/:id', (req, res) => {
  const { id } = req.params;
  const rawRoll = req.body.roll_no ?? req.body.roll_number ?? '';
  const { name, department, year, email, phone, attendance, gpa } = req.body;

  const cleanRoll = String(rawRoll).trim();
  const cleanName = String(name || '').trim();
  const cleanDept = String(department || '').trim();
  const cleanYear = String(year || '').trim();

  if (!cleanRoll || !cleanName || !cleanDept || !cleanYear) {
    return res.status(400).json({
      message: 'Roll No, Name, Department, and Year are required'
    });
  }

  const cleanEmail = email ? String(email).trim() : null;
  const cleanPhone = phone ? String(phone).trim() : null;
  const cleanAtt = attendance !== '' && attendance !== undefined ? Number(attendance) : 0;
  const cleanGpa = gpa !== '' && gpa !== undefined ? Number(gpa) : 0;

  const sql = `
    UPDATE students
    SET roll_no = ?,
        name = ?,
        department = ?,
        year = ?,
        email = ?,
        phone = ?,
        attendance = ?,
        gpa = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [cleanRoll, cleanName, cleanDept, cleanYear, cleanEmail, cleanPhone, cleanAtt, cleanGpa, id],
    (err, result) => {
      if (err) {
        if (err.code === 'ER_DUP_ENTRY') {
          return res.status(409).json({ message: `Roll No "${cleanRoll}" already exists` });
        }
        return res.status(500).json({ error: err.message });
      }
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: 'Student not found' });
      }

      db.query('SELECT * FROM students WHERE id = ?', [id], (selErr, updatedRows) => {
        if (selErr) return res.status(500).json({ error: selErr.message });
        res.json({
          message: 'Student updated successfully',
          student: updatedRows[0]
        });
      });
    }
  );
});

// Delete student (archives into deleted_students first)
app.delete('/api/students/:id', (req, res) => {
  const { id } = req.params;

  db.query('SELECT * FROM students WHERE id = ?', [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    const st = rows[0];
    const archiveSql = `
      INSERT INTO deleted_students
      (original_id, roll_no, name, department, year, email, phone, attendance, gpa)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      archiveSql,
      [
        st.id,
        st.roll_no,
        st.name,
        st.department,
        st.year,
        st.email,
        st.phone,
        st.attendance,
        st.gpa
      ],
      (archiveErr) => {
        if (archiveErr) return res.status(500).json({ error: archiveErr.message });

        db.query('DELETE FROM students WHERE id = ?', [id], (delErr) => {
          if (delErr) return res.status(500).json({ error: delErr.message });
          res.json({ message: 'Student archived and deleted successfully' });
        });
      }
    );
  });
});

// Student Portal Login
app.post('/api/student-login', (req, res) => {
  const rawRoll = req.body.roll_no ?? req.body.roll_number ?? '';
  const { name, department, year } = req.body;

  const cleanRoll = String(rawRoll).trim();
  const cleanName = String(name || '').trim();
  const cleanDept = String(department || '').trim();
  const cleanYear = String(year || '').trim();

  if (!cleanRoll || !cleanName || !cleanYear) {
    return res.status(400).json({
      message: 'Roll No, Name, and Year are required'
    });
  }

  const sql = cleanDept
    ? `
      SELECT * FROM students
      WHERE TRIM(roll_no) = ?
        AND LOWER(TRIM(name)) = LOWER(TRIM(?))
        AND LOWER(TRIM(department)) = LOWER(TRIM(?))
        AND TRIM(year) = ?
    `
    : `
      SELECT * FROM students
      WHERE TRIM(roll_no) = ?
        AND LOWER(TRIM(name)) = LOWER(TRIM(?))
        AND TRIM(year) = ?
    `;

  const params = cleanDept
    ? [cleanRoll, cleanName, cleanDept, cleanYear]
    : [cleanRoll, cleanName, cleanYear];

  db.query(sql, params, (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (rows.length === 0) {
      return res.status(401).json({
        message: 'Invalid Roll No, Name, Department, or Year'
      });
    }
    res.json({ student: rows[0] });
  });
});

// Student Dashboard Data
app.get('/api/student-portal/:rollNo', (req, res) => {
  const rollNo = String(req.params.rollNo).trim();

  db.query('SELECT * FROM students WHERE TRIM(roll_no) = ?', [rollNo], (err, studentRows) => {
    if (err) return res.status(500).json({ error: err.message });
    if (studentRows.length === 0) {
      return res.status(404).json({ message: 'Student not found' });
    }

    db.query('SELECT * FROM exams ORDER BY exam_date ASC', (err2, examRows) => {
      if (err2) return res.status(500).json({ error: err2.message });

      db.query('SELECT * FROM results WHERE TRIM(roll_no) = ?', [rollNo], (err3, resultRows) => {
        if (err3) return res.status(500).json({ error: err3.message });

        res.json({
          student: studentRows[0],
          hallTicketExams: examRows,
          results: resultRows,
          attendance: studentRows[0].attendance ?? 0,
          gpa: studentRows[0].gpa ?? 0
        });
      });
    });
  });
});

// Events Routes
app.get('/api/events', (req, res) => {
  db.query('SELECT * FROM events ORDER BY event_date ASC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/events', (req, res) => {
  const { title, event_date, venue, description } = req.body;
  db.query(
    'INSERT INTO events (title, event_date, venue, description) VALUES (?, ?, ?, ?)',
    [title, event_date, venue, description],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: result.insertId, title, event_date, venue, description });
    }
  );
});

// Exams Routes
app.get('/api/exams', (req, res) => {
  db.query('SELECT * FROM exams ORDER BY exam_date ASC', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/exams', (req, res) => {
  const { subject_code, subject_name, semester, exam_date, exam_time } = req.body;
  db.query(
    'INSERT INTO exams (subject_code, subject_name, semester, exam_date, exam_time) VALUES (?, ?, ?, ?, ?)',
    [subject_code, subject_name, semester, exam_date, exam_time],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: result.insertId, subject_code, subject_name, semester, exam_date, exam_time });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});