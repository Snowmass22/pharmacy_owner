 // ...existing code...
const express = require('express');
const path = require('path');
const app = express();
const port = 8080;

// view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// parsers
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// --- in-memory demo storage (replace with DB in production) ---
const stocks = []; // { type, quantity, company, expiry }
const pendingOrders = [
  { id: 'ORD-1001', items: 'Paracetamol x10', from: 'Clinic A', status: 'pending' },
  { id: 'ORD-1002', items: 'Cough Syrup x5', from: 'Clinic B', status: 'pending' }
];

// home
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// render signup/login page
app.get('/pharm', (req, res) => {
  res.render('pharm_signup');
});

// render dashboard (GET)
app.get('/pharm/dashboard', (req, res) => {
  res.render('pharm_dashboard', {
    ownerName: 'Pharmacy Owner',
    stocks,
    pendingOrders,
    location: 'Arsekar Residency Poriebhat Verna, Goa',
    timings: '09:00 - 21:00'
  });
});

// handle login form submit (POST /pharm/login)
app.post('/pharm/login', (req, res) => {
  const { email /*, password*/ } = req.body;
  // demo: render dashboard using email as owner identifier
  res.render('pharm_dashboard', {
    ownerName: email || 'Pharmacy Owner',
    stocks,
    pendingOrders,
    location: 'Arsekar Residency Poriebhat Verna, Goa',
    timings: '09:00 - 21:00',
    page: 'login',
    data: { email }
  });
});

// handle signup form submit (POST /pharm/signup)
app.post('/pharm/signup', (req, res) => {
  const { fullname, pharmacyname, license, phone, email } = req.body;
  // demo: render dashboard using submitted info
  res.render('pharm_dashboard', {
    ownerName: fullname || pharmacyname || 'Pharmacy Owner',
    stocks,
    pendingOrders,
    location: 'Arsekar Residency Poriebhat Verna, Goa',
    timings: '09:00 - 21:00',
    page: 'signup',
    data: { fullname, pharmacyname, license, phone, email }
  });
});

// Update your add-stock handler
app.post('/pharm/add-stock', (req, res) => {
  const { type, quantity, company, expiry } = req.body;
  if (type && quantity) {
    stocks.push({ type, quantity: Number(quantity), company, expiry });
  }
  // Pass all required data when redirecting
  res.render('pharm_dashboard', {
    stocks,
    pendingOrders,
    ownerName: 'Pharmacy Owner',
    data: {}, // Add empty data object
    location: 'Arsekar Residency Poriebhat Verna, Goa',
    timings: '09:00 - 21:00'
  });
});
    app.post('/pharm/logout', (req, res) => {
    // In a real app, you would destroy the session here
    res.redirect('/pharm'); // Redirect back to login/signup page
});

 app.post('/pharm/order/decision', (req, res) => {
  const { id, decision } = req.body;
  const ord = pendingOrders.find(o => o.id === id);
  if (ord) ord.status = decision === 'accept' ? 'accepted' : 'rejected';

  if (decision === 'accept') {
    const confirmation = { items: ord?.items || '6 items', total: ord?.total || '219 EGP', deliveryInMinutes: 59, deliveryAt: '02:02 PM', deliveryTo: 'Home' };
    return res.render('accept', { confirmation }); // ensure views/accept.ejs exists
  }
  else{
    return res.render('reject', { orderId: id }); // ensure views/reject.ejs exists
  }

  res.redirect('/pharm/dashboard');
});
// start
 // filepath: c:\Users\Tejas\OneDrive\Desktop\pcce hackthon\index.js
// ...existing code...
require('dotenv').config(); // load .env in dev
const twilio = require('twilio');
const client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);

// ...existing code...

app.post('/send-sms', async (req, res) => {
  const { message } = req.body; // expect { message: "..." } from client
  if (!message) return res.status(400).json({ success: false, error: 'message required' });
  if (!process.env.TWILIO_FROM_NUMBER || !process.env.TO_NUMBER) {
    return res.status(500).json({ success: false, error: 'missing TWILIO_FROM_NUMBER or TO_NUMBER env vars' });
  }

  try {
    const msg = await client.messages.create({
      from: process.env.TWILIO_FROM_NUMBER,
      to: process.env.TO_NUMBER,
      body: message
    });
    console.log('SMS sent, sid=', msg.sid);
    return res.json({ success: true, sid: msg.sid });
  } catch (err) {
    console.error('Twilio error:', err);
    return res.status(500).json({ success: false, error: err.message || err });
  }
});




app.listen(port, () => {
  console.log(`App listening on http://localhost:${port}`);
});
// ...existing code...