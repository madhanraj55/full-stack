const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const cors = require('cors');

const app = express();
const PORT = 3000;
const SECRET_KEY = 'your-secret-key';

app.use(cors());
app.use(express.json());

let db = JSON.parse(fs.readFileSync('db.json', 'utf-8'));

const saveDb = () => {
  fs.writeFileSync('db.json', JSON.stringify(db, null, 2));
};

// Register
app.post('/register', async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

  const userExists = db.users.find(u => u.email === email);
  if (userExists) return res.status(400).json({ error: 'User already exists' });

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = { id: Date.now(), email, password: hashedPassword };
  db.users.push(user);
  saveDb();

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ accessToken: token });
});

// Login
app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = db.users.find(u => u.email === email);
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) return res.status(400).json({ error: 'Invalid credentials' });

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET_KEY, { expiresIn: '1h' });
  res.json({ accessToken: token });
});

// Middleware to verify token
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ error: 'No token provided' });

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Protected routes for employees
app.get('/employees', authenticate, (req, res) => {
  res.json(db.employees);
});

app.get('/employees/:id', authenticate, (req, res) => {
  const employee = db.employees.find(e => e.id == req.params.id);
  if (!employee) return res.status(404).json({ error: 'Employee not found' });
  res.json(employee);
});

app.post('/employees', authenticate, (req, res) => {
  const employee = { ...req.body, id: Date.now() };
  db.employees.push(employee);
  saveDb();
  res.json(employee);
});

app.put('/employees/:id', authenticate, (req, res) => {
  const index = db.employees.findIndex(e => e.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Employee not found' });
  db.employees[index] = { ...db.employees[index], ...req.body };
  saveDb();
  res.json(db.employees[index]);
});

app.delete('/employees/:id', authenticate, (req, res) => {
  const index = db.employees.findIndex(e => e.id == req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Employee not found' });
  db.employees.splice(index, 1);
  saveDb();
  res.json({ message: 'Employee deleted' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
