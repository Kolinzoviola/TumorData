
const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('../database/tumors.db', (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connected to the tumors database.');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS tumors (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    age INTEGER,
    sex TEXT,
    site TEXT,
    size REAL,
    type TEXT,
    grade TEXT,
    stage TEXT,
    surgery TEXT,
    chemotherapy TEXT,
    radiotherapy TEXT,
    recurrence TEXT,
    survival TEXT,
    treating_center TEXT
  )`);
});

app.get('/', (req, res) => {
    res.send('Tumor Database Backend');
});

app.get('/tumors', (req, res) => {
  db.all('SELECT * FROM tumors', [], (err, rows) => {
    if (err) {
      res.status(400).json({'error': err.message});
      return;
    }
    res.json({
      'message': 'success',
      'data': rows
    });
  });
});

app.post('/tumors', (req, res) => {
  const {
    age,
    sex,
    site,
    size,
    type,
    grade,
    stage,
    surgery,
    chemotherapy,
    radiotherapy,
    recurrence,
    survival,
    treating_center
  } = req.body;
  const sql = `INSERT INTO tumors (age, sex, site, size, type, grade, stage, surgery, chemotherapy, radiotherapy, recurrence, survival, treating_center)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
  const params = [age, sex, site, size, type, grade, stage, surgery, chemotherapy, radiotherapy, recurrence, survival, treating_center];
  db.run(sql, params, function(err) {
    if (err) {
      res.status(400).json({'error': err.message});
      return;
    }
    res.json({
      'message': 'success',
      'data': { id: this.lastID, ...req.body }
    });
  });
});

app.put('/tumors/:id', (req, res) => {
    const { id } = req.params;
    const {
        age,
        sex,
        site,
        size,
        type,
        grade,
        stage,
        surgery,
        chemotherapy,
        radiotherapy,
        recurrence,
        survival,
        treating_center
    } = req.body;
    const sql = `UPDATE tumors SET
        age = ?,
        sex = ?,
        site = ?,
        size = ?,
        type = ?,
        grade = ?,
        stage = ?,
        surgery = ?,
        chemotherapy = ?,
        radiotherapy = ?,
        recurrence = ?,
        survival = ?,
        treating_center = ?
        WHERE id = ?`;
    const params = [age, sex, site, size, type, grade, stage, surgery, chemotherapy, radiotherapy, recurrence, survival, treating_center, id];
    db.run(sql, params, function(err) {
        if (err) {
            res.status(400).json({ 'error': err.message });
            return;
        }
        res.json({
            message: 'success',
            data: { id: id, ...req.body },
            changes: this.changes
        });
    });
});

app.delete('/tumors/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM tumors WHERE id = ?';
  db.run(sql, id, function(err) {
    if (err) {
      res.status(400).json({'error': res.message});
      return;
    }
    res.json({ message: 'deleted', changes: this.changes });
  });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
