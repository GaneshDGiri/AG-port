import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';

import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';
import './App.css';

function PortfolioHome({ data }) {
  if (!data) return <div style={{height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'}}>Loading...</div>;
  return (
    <>
      <Navbar />
      <main>
        <Hero data={data.hero} />
        <About data={data.about} education={data.education} />
        <Projects data={data.projects} />
        <Contact contactEmail={data.contactEmail} />
      </main>
      <Footer data={data} />
    </>
  );
}

function App() {
  const [portfolioData, setPortfolioData] = useState(null);

  const fetchPortfolio = async () => {
    try {
      const res = await axios.get('/api/portfolio');
      setPortfolioData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchPortfolio();
  }, []);

  return (
    <div className="app">
      <div className="gradient-bg"></div>
      <ToastContainer theme="dark" />
      <Routes>
        <Route path="/" element={<PortfolioHome data={portfolioData} />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard onUpdate={fetchPortfolio} portfolioData={portfolioData} />} />
      </Routes>
    </div>
  );
}

export default App;
