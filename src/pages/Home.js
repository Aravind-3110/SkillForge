import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>
          Welcome to <span className="brand-name">SkillForge 🛠️</span>
        </h1>
        <p>
          Your one-stop platform for mastering tech skills with hands-on learning paths and expert instructors.
        </p>
        <div className="hero-buttons">
          <Link to="/courses" className="btn-primary">🚀 Explore Courses</Link>
          <Link to="/register" className="btn-outline">✨ Join for Free</Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature">
          <h3>📚 Expert-Led Courses</h3>
          <p>Learn from industry professionals with real-world experience.</p>
        </div>
        <div className="feature">
          <h3>🛠️ Hands-On Projects</h3>
          <p>Build real applications to strengthen your skills and resume.</p>
        </div>
        <div className="feature">
          <h3>📈 Personalized Dashboard</h3>
          <p>Track your progress, manage enrollments, and stay motivated.</p>
        </div>
      </section>
    </div>
  );
}

export default Home;
