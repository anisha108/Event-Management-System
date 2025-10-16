// index.js
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// ==================== MySQL Connection ====================
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'anisha10862',
  database: 'eventmanagement',
});

db.connect(err => {
  if (err) {
    console.error('Error connecting to MySQL:', err);
    return;
  }
  console.log('Connected to MySQL database');
});

// ==================== CUSTOMER APIs ====================
// Register customer
app.post('/api/customers/register', (req, res) => {
  const { cust_id, name, email, age, phone_no, address, account_number, password } = req.body;

  const checkQuery = 'SELECT * FROM customer WHERE cust_id = ?';
  db.query(checkQuery, [cust_id], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    if (result.length > 0) return res.status(400).json({ message: 'Customer ID already exists' });

    const insertQuery = `
      INSERT INTO customer (cust_id, name, email, age, phone_no, address, account_number, password)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(insertQuery, [cust_id, name, email, age, phone_no, address, account_number, password], (err) => {
      if (err) return res.status(500).json({ message: 'Failed to create account' });
      res.json({ message: 'Account created successfully' });
    });
  });
});

// Customer login
app.post('/api/customers/login', (req, res) => {
  const { cust_id, password } = req.body;
  const query = 'SELECT * FROM customer WHERE cust_id = ? AND password = ?';
  db.query(query, [cust_id, password], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    if (result.length === 0) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({ message: 'Login successful', customer: result[0] });
  });
});

// Employee login
app.post('/api/employees/login', (req, res) => {
  const { email, password } = req.body;
  const query = 'SELECT * FROM employee WHERE email = ? AND password = ?';
  db.query(query, [email, password], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    if (result.length === 0) return res.status(401).json({ message: 'Invalid credentials' });
    res.json({ message: 'Login successful', employee: result[0] });
  });
});

// ==================== EVENT BOOKING ====================
app.post('/api/events/book', (req, res) => {
  const { eventName, eventType, date, time, guests, specialRequests } = req.body;

  const selectedDateTime = new Date(`${date}T${time}`);
  if (selectedDateTime <= new Date()) return res.status(400).json({ message: 'Event must be in the future' });

  const sql = `
    INSERT INTO event (eventName, eventType, date, time, guests, specialRequests)
    VALUES (?, ?, ?, ?, ?, ?)
  `;
  db.query(sql, [eventName, eventType, date, time, guests, specialRequests], (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    res.json({ message: 'Event booked successfully', eventId: result.insertId });
  });
});

// ==================== VENUE SELECTION ====================
app.post('/api/venue/select', (req, res) => {
  const { location, max_capacity, cost } = req.body;

  // Generate venue_id
  db.query("SELECT MAX(CAST(SUBSTRING(venue_id,2) AS UNSIGNED)) AS max_id FROM venue", (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    const newId = result[0].max_id ? `V${String(result[0].max_id + 1).padStart(2,'0')}` : 'V01';

    const sql = "INSERT INTO venue (venue_id, location, max_capacity, cost) VALUES (?, ?, ?, ?)";
    db.query(sql, [newId, location, max_capacity, cost], (err) => {
      if (err) return res.status(500).json({ message: 'Failed to save venue' });
      res.json({ message: 'Venue selection saved', venue_id: newId });
    });
  });
});

// ==================== CATERING SELECTION ====================
app.post('/api/caterer/select', (req, res) => {
  const { name, contact, specialty, charges } = req.body;

  db.query("SELECT MAX(CAST(SUBSTRING(catering_id,2) AS UNSIGNED)) AS max_id FROM catering", (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    const newId = result[0].max_id ? `C${String(result[0].max_id + 1).padStart(4,'0')}` : 'C0001';

    const sql = "INSERT INTO catering (catering_id, name, contact, specialty, charges) VALUES (?, ?, ?, ?, ?)";
    db.query(sql, [newId, name, contact, specialty, charges], (err) => {
      if (err) return res.status(500).json({ message: 'Failed to save catering' });
      res.json({ message: 'Catering selection saved', catering_id: newId });
    });
  });
});

// ==================== MEDIA SELECTION ====================
app.post('/api/media/select', (req, res) => {
  const { name, contact, cost, photography, videography, albumprinting, drone, crane } = req.body;

  db.query("SELECT MAX(CAST(SUBSTRING(media_id,2) AS UNSIGNED)) AS max_id FROM media", (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    const newId = result[0].max_id ? `M${String(result[0].max_id + 1).padStart(4,'0')}` : 'M0001';

    const sql = `
      INSERT INTO media (media_id, name, contact, cost, photography, videography, albumprinting, drone, crane)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(sql, [
      newId, name, contact, cost,
      photography ? 1 : 0,
      videography ? 1 : 0,
      albumprinting ? 1 : 0,
      drone ? 1 : 0,
      crane ? 1 : 0
    ], (err) => {
      if (err) return res.status(500).json({ message: 'Failed to save media' });
      res.json({ message: 'Media selection saved successfully!', media_id: newId });
    });
  });
});

// ==================== BILL CREATION ====================
app.post('/api/bill/create', (req, res) => {
  // For simplicity, get the latest event, customer, venue, catering, media
  const sql = `
    SELECT
      (SELECT MAX(event_id) FROM event) AS event_id,
      (SELECT MAX(cust_id) FROM customer) AS cust_id,
      (SELECT MAX(venue_id) FROM venue) AS venue_id,
      (SELECT MAX(catering_id) FROM catering) AS catering_id,
      (SELECT MAX(media_id) FROM media) AS media_id
  `;
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });

    const { event_id, cust_id, venue_id, catering_id, media_id } = result[0];

    db.query("SELECT MAX(CAST(SUBSTRING(bill_id,2) AS UNSIGNED)) AS max_id FROM bill", (err, billResult) => {
      if (err) return res.status(500).json({ message: 'DB Error' });

      const newBillId = billResult[0].max_id ? `B${String(billResult[0].max_id + 1).padStart(4,'0')}` : 'B0001';

      const insertBill = `
        INSERT INTO bill (bill_id, event_id, cust_id, venue_id, catering_id, media_id, total_amount)
        VALUES (?, ?, ?, ?, ?, ?, 0)
      `;
      db.query(insertBill, [newBillId, event_id, cust_id, venue_id, catering_id, media_id], (err) => {
        if (err) return res.status(500).json({ message: 'Failed to create bill' });
        res.json({ message: 'Bill created successfully', bill_id: newBillId });
      });
    });
  });
});

// ==================== GET COUNTS ====================
app.get('/api/employees/count', (req, res) => {
  db.query("SELECT COUNT(*) AS count FROM employee", (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    res.json({ count: result[0].count });
  });
});

app.get('/api/customers/count', (req, res) => {
  db.query("SELECT COUNT(*) AS count FROM customer", (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    res.json({ count: result[0].count });
  });
});

app.get('/api/events/count', (req, res) => {
  db.query("SELECT COUNT(*) AS count FROM event", (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    res.json({ count: result[0].count });
  });
});

// ==================== GET ALL ====================
app.get('/api/employees', (req, res) => {
  db.query("SELECT emp_id, name, email, phone_no FROM employee", (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    res.json(result);
  });
});

app.get('/api/customers', (req, res) => {
  db.query("SELECT cust_id, name, email, phone_no FROM customer", (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    res.json(result);
  });
});

app.get('/api/events', (req, res) => {
  db.query("SELECT event_id, eventName, eventType, date, time, guests FROM event", (err, result) => {
    if (err) return res.status(500).json({ message: 'DB Error' });
    res.json(result);
  });
});

// ==================== GET LATEST BILL SUMMARY ====================
app.get('/api/bill/summary/latest', (req, res) => {
  const sql = `
    SELECT
      b.bill_id,
      e.eventName, e.eventType, e.date AS eventDate, e.time AS eventTime, e.guests,
      v.location AS venueName, v.max_capacity AS capacity, v.cost AS venueCost,
      c.name AS catererName, c.specialty AS menu, c.charges AS catererCost,
      m.name AS mediaName, m.cost AS mediaCost
    FROM bill b
    JOIN event e ON b.event_id = e.event_id
    JOIN venue v ON b.venue_id = v.venue_id
    JOIN catering c ON b.catering_id = c.catering_id
    JOIN media m ON b.media_id = m.media_id
    ORDER BY b.bill_id DESC
    LIMIT 1
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'DB Error', error: err.message });
    if (results.length === 0) return res.status(404).json({ message: 'No bill found' });

    const row = results[0];

    const venueCost = parseFloat(row.venueCost) || 0;
    const catererCost = parseFloat(row.catererCost) || 0;
    const mediaCost = parseFloat(row.mediaCost) || 0;

    const subtotal = venueCost + catererCost + mediaCost;
    const tax = +(subtotal * 0.0825).toFixed(2);
    const total = +(subtotal + tax).toFixed(2);

    const response = {
      eventDetails: {
        eventName: row.eventName,
        eventType: row.eventType,
        eventDate: row.eventDate,
        eventTime: row.eventTime,
        guests: row.guests,
      },
      venueDetails: {
        name: row.venueName,
        capacity: row.capacity,
        price: venueCost,
      },
      cateringDetails: {
        menu: row.menu,
        catererName: row.catererName,
        cost: catererCost,
      },
      mediaDetails: {
        mediaName: row.mediaName,
        cost: mediaCost,
      },
      totalAmount: {
        subtotal,
        tax,
        total,
      },
    };

    res.json(response);
  });
});


// ==================== START SERVER ====================
const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
