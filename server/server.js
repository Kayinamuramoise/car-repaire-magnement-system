import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from './db.js';

const app = express();
app.use(express.json());

// Simple CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  next();
});

const JWT_SECRET = 'supersecretkey123';

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'Access denied' });
  try {
    const verified = jwt.verify(token, JWT_SECRET);
    req.user = verified;
    next();
  } catch (err) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const users = await query('SELECT * FROM Users WHERE username = ?', [username]);
    if (users.length === 0) return res.status(400).json({ error: 'User not found' });
    
    const validPass = await bcrypt.compare(password, users[0].password);
    if (!validPass) return res.status(400).json({ error: 'Invalid password' });
    
    const token = jwt.sign({ id: users[0].id }, JWT_SECRET);
    res.json({ token, username });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/cars', auth, async (req, res) => {
  try {
    const { PlateNumber, Type, Model, DriverPhone, manufacturingYear, MechanicName } = req.body;
    await query('INSERT INTO Car (PlateNumber, Type, Model, DriverPhone, manufacturingYear, MechanicName) VALUES (?, ?, ?, ?, ?, ?)', 
      [PlateNumber, Type, Model, DriverPhone, manufacturingYear, MechanicName]);
    res.status(201).json({ message: 'Car inserted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/cars', auth, async (req, res) => {
  try {
    const cars = await query('SELECT * FROM Car');
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/services', auth, async (req, res) => {
  try {
    const { ServiceName, ServicePrice } = req.body;
    await query('INSERT INTO Services (ServiceName, ServicePrice) VALUES (?, ?)', 
      [ServiceName, ServicePrice]);
    res.status(201).json({ message: 'Service inserted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/services', auth, async (req, res) => {
  try {
    const services = await query('SELECT * FROM Services');
    res.json(services);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/service-packages', auth, async (req, res) => {
  try {
    const { PlateNumber, ServiceID, Date: ServiceDate } = req.body;
    await query('INSERT INTO ServicePackage (PlateNumber, ServiceID, Date) VALUES (?, ?, ?)', 
      [PlateNumber, ServiceID, ServiceDate]);
    res.status(201).json({ message: 'ServicePackage inserted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/service-packages', auth, async (req, res) => {
  try {
    const sp = await query(`
      SELECT sp.*, s.ServiceName, s.ServicePrice 
      FROM ServicePackage sp 
      JOIN Services s ON sp.ServiceID = s.ServiceID
    `);
    res.json(sp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/service-packages/:id', auth, async (req, res) => {
  try {
    const { PlateNumber, ServiceID, Date: ServiceDate } = req.body;
    await query('UPDATE ServicePackage SET PlateNumber = ?, ServiceID = ?, Date = ? WHERE RecordNumber = ?', 
      [PlateNumber, ServiceID, ServiceDate, req.params.id]);
    res.json({ message: 'ServicePackage updated successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/service-packages/:id', auth, async (req, res) => {
  try {
    await query('DELETE FROM ServicePackage WHERE RecordNumber = ?', [req.params.id]);
    res.json({ message: 'ServicePackage deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/payments', auth, async (req, res) => {
  try {
    const { PlateNumber, AmountPaid, PaymentDate } = req.body;
    await query('INSERT INTO Payment (PlateNumber, AmountPaid, PaymentDate) VALUES (?, ?, ?)', 
      [PlateNumber, AmountPaid, PaymentDate]);
    res.status(201).json({ message: 'Payment inserted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/payments', auth, async (req, res) => {
  try {
    const payments = await query('SELECT * FROM Payment');
    res.json(payments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/reports', auth, async (req, res) => {
  try {
    const date = req.query.date || new Date().toISOString().split('T')[0];
    const report = await query(`
      SELECT p.PlateNumber, p.AmountPaid, p.PaymentDate, s.ServiceName
      FROM Payment p
      LEFT JOIN (
        SELECT PlateNumber, MAX(ServiceID) as ServiceID 
        FROM ServicePackage 
        GROUP BY PlateNumber
      ) sp ON p.PlateNumber = sp.PlateNumber
      LEFT JOIN Services s ON sp.ServiceID = s.ServiceID
      WHERE p.PaymentDate = ?
    `, [date]);
    res.json(report);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/bill/:recordNumber', auth, async (req, res) => {
  try {
    const bill = await query(`
      SELECT sp.RecordNumber, sp.PlateNumber, s.ServiceName, s.ServicePrice, sp.Date 
      FROM ServicePackage sp
      JOIN Services s ON sp.ServiceID = s.ServiceID
      WHERE sp.RecordNumber = ?
    `, [req.params.recordNumber]);
    res.json(bill[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
