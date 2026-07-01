require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Contact = require('./models/Contact');
const Admin = require('./models/Admin');
const Portfolio = require('./models/Portfolio');
const auth = require('./middleware/auth');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
let mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ganesh_portfolio';
if (mongoURI.includes('<cluster-url>')) {
  mongoURI = 'mongodb://127.0.0.1:27017/ganesh_portfolio';
  console.log('Using local MongoDB fallback since Atlas URI contains placeholders.');
}

mongoose.connect(mongoURI)
  .then(async () => {
    console.log('MongoDB Connected');
    
    // Seed Admin
    const adminExists = await Admin.findOne({ email: 'giriganesh016@gmail.com' });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Gani@3010', salt);
      const newAdmin = new Admin({
        email: 'giriganesh016@gmail.com',
        password: hashedPassword
      });
      await newAdmin.save();
      console.log('Default Admin seeded');
    }

    // Seed Portfolio
    const portfolioExists = await Portfolio.findOne();
    if (!portfolioExists) {
      const newPortfolio = new Portfolio({
        hero: {
          name: 'Ganesh Giri',
          roles: 'Full Stack (MERN) Developer',
          subtitle: 'Enthusiastic and detail-oriented developer specializing in the MERN Stack. Passionate about building responsive web applications and scalable APIs.',
          resumeLink: '#'
        },
        about: {
          bio: 'I am a Full Stack Developer.',
          skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'GitHub']
        },
        education: [
          { degree: 'BE (Information Technology)', institution: 'SKNSITS, Lonavala', year: '2024' }
        ],
        projects: [
          {
            title: 'E-commerce Platform',
            description: 'A full-stack e-commerce application with admin dashboard, secure payment gateway, and real-time inventory management.',
            imageUrl: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=500&q=80',
            liveLink: '#',
            repoLink: '#',
            technologies: ['React', 'Node.js', 'MongoDB', 'Express']
          },
          {
            title: 'Task Management System',
            description: 'Collaborative task management tool with real-time updates, drag-and-drop boards, and team chat functionality.',
            imageUrl: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?w=500&q=80',
            liveLink: '#',
            repoLink: '#',
            technologies: ['React', 'Firebase', 'Tailwind CSS']
          },
          {
            title: 'Social Media Dashboard',
            description: 'Analytics dashboard aggregating data from multiple social media platforms with customizable widgets and exportable reports.',
            imageUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80',
            liveLink: '#',
            repoLink: '#',
            technologies: ['Vue.js', 'Python', 'PostgreSQL']
          }
        ]
      });
      await newPortfolio.save();
      console.log('Default Portfolio seeded');
    }
  })
  .catch(err => console.log('MongoDB Connection Error:', err));

// Routes
// --- Auth Routes ---
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    let admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(400).json({ error: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(400).json({ error: 'Invalid Credentials' });
    }

    const payload = { admin: { id: admin.id } };

    jwt.sign(
      payload,
      process.env.JWT_SECRET || 'secret',
      { expiresIn: 360000 },
      (err, token) => {
        if (err) throw err;
        res.json({ token });
      }
    );
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// --- Portfolio Routes ---
// Get Portfolio Data
app.get('/api/portfolio', async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne();
    res.json(portfolio);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// Update Portfolio Data (Protected)
app.put('/api/portfolio', auth, async (req, res) => {
  try {
    let portfolio = await Portfolio.findOne();
    if (portfolio) {
      // Update
      portfolio = await Portfolio.findOneAndUpdate(
        { _id: portfolio.id },
        { $set: req.body },
        { new: true }
      );
      return res.json(portfolio);
    }
    
    // Create if doesn't exist
    portfolio = new Portfolio(req.body);
    await portfolio.save();
    res.json(portfolio);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});


app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please provide all fields' });
    }

    const newContact = new Contact({ name, email, message });
    await newContact.save();

    res.status(201).json({ success: true, message: 'Message sent successfully!' });
  } catch (error) {
    console.error('Error saving contact:', error);
    res.status(500).json({ error: 'Server error' });
  }
});
app.get('/api/contact', auth, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

app.delete('/api/contact/:id', auth, async (req, res) => {
  try {
    await Contact.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Message deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

const PORT = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}
module.exports = app;
