import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "../App.css";

export default function Home() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  // Cosmic particle background
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      radius: Math.random() * 1.5 + 0.5,
      speedX: (Math.random() - 0.5) * 0.08,
      speedY: (Math.random() - 0.5) * 0.08
    }));
    let frame;
    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI);
        ctx.fillStyle = "rgba(255,215,0,0.5)";
        ctx.fill();
      });
      frame = requestAnimationFrame(animate);
    };
    animate();
    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="home-container">
      <canvas ref={canvasRef} className="canvas-bg" />
      <header className="premium-header">
        <div className="logo-wrap">
          <img src={logo} alt="logo" className="logo-img-small"/>
          <span className="logo-text">RV Astro Vastu</span>
        </div>
        <nav className="nav">
          <span onClick={() => navigate("/")}>Home</span>
          <span onClick={() => navigate("/dashboard")}>Dashboard</span>
          <span onClick={() => navigate("/kundali")}>Kundali</span>
          <span onClick={() => navigate("/ai")}>AI Chat</span>
        </nav>
      </header>

      <section className="hero">
        <motion.img src={logo} className="hero-logo" alt="RV Astro Vastu" 
          initial={{ opacity:0, y:-30 }} animate={{ opacity:1, y:0 }} />
        <motion.h1 className="premium-title" initial={{opacity:0}} animate={{opacity:1}}>
          Unlock Your Destiny 🔮
        </motion.h1>
        <motion.p className="tagline" initial={{opacity:0}} animate={{opacity:1}}>
          AI + Vedic Astrology • Accurate Predictions • Life Guidance
        </motion.p>
        <div className="button-group">
          <button className="gold-btn" onClick={()=>navigate("/kundali")}>💬 Free Consultation</button>
          <button className="gold-btn" onClick={()=>navigate("/dashboard")}>📊 Dashboard</button>
        </div>
      </section>
    </div>
  );
}