import "./Landing.css";
import { useNavigate } from "react-router-dom";

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">

      {/* Navbar */}
      <nav className="navbar">

  <div className="logo">
    <span className="logo-icon">🚀</span>
    NxtIntern
  </div>

  <ul className="nav-links">
    <li><a href="#features">Features</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#faq">FAQ</a></li>
  </ul>

  <div className="nav-buttons">
    <button
  className="login-btn"
  onClick={() => navigate("/login")}
>
  Login
</button>
    <button
  className="start-btn"
  onClick={() => navigate("/signup")}
>
  Get Started
</button>
  </div>

</nav>
      {/* Hero Section */}
   <section className="hero">

  <div className="hero-left">

    <p className="tagline">
      🚀 Trusted by aspiring developers
    </p>

    <h1>
      Crack Your Dream
      <br />
      Internship with
      <span> NxtIntern</span>
    </h1>

    <p className="hero-text">
      Track internship applications,
      stay consistent with DSA,
      optimize your resume,
      and manage your entire placement journey —
      all from one dashboard.
    </p>

    <div className="hero-buttons">

      <button
className="primary-btn"
onClick={() => navigate("/signup")}
>
        Get Started →
      </button>

      <button
className="secondary-btn"
onClick={()=>{
document.getElementById("features")?.scrollIntoView({
behavior:"smooth"
})
}}
>
        
        Watch Demo
      </button>

    </div>

  </div>

  <div className="hero-right">

    <div className="dashboard-card">

      <h3>Dashboard Preview</h3>

      <div className="stat">
        <span>Applications</span>
        <strong>23</strong>
      </div>

      <div className="stat">
        <span>DSA Progress</span>
        <strong>68%</strong>
      </div>

      <div className="stat">
        <span>Resume Score</span>
        <strong>91</strong>
      </div>

      <div className="stat">
        <span>Goals</span>
        <strong>5/7</strong>
      </div>

      <div className="progress">

        <div className="progress-fill"></div>

      </div>

    </div>

  </div>

</section>
{/* Features */}

<section className="features" id="features">

  <h2>Everything You Need To Land Your Dream Internship</h2>

  <p className="features-subtitle">
    One platform. Zero chaos. Track your complete placement journey.
  </p>

  <div className="feature-grid">

    <div className="feature-card">
      <div className="icon">📋</div>
      <h3>Application Tracker</h3>
      <p>
        Track every internship application with Applied, Interview,
        Rejected and Offer status.
      </p>
    </div>

    <div className="feature-card">
      <div className="icon">💻</div>
      <h3>DSA Tracker</h3>
      <p>
        Practice Striver, NeetCode, Love Babbar and more with progress
        tracking.
      </p>
    </div>

    <div className="feature-card">
      <div className="icon">📄</div>
      <h3>Resume Manager</h3>
      <p>
        Upload, organize and manage multiple resumes for different roles.
      </p>
    </div>

    <div className="feature-card">
      <div className="icon">🎯</div>
      <h3>Goals</h3>
      <p>
        Build daily goals and stay consistent throughout your placement
        preparation.
      </p>
    </div>

    <div className="feature-card">
      <div className="icon">📈</div>
      <h3>Analytics</h3>
      <p>
        Visualize applications, DSA progress and productivity with beautiful
        charts.
      </p>
    </div>

    <div className="feature-card">
      <div className="icon">🌙</div>
      <h3>Dark Mode</h3>
      <p>
        A distraction-free experience with beautiful Light and Dark themes.
      </p>
    </div>

  </div>

</section>
{/* How It Works */}

<section className="how-it-works">

  <h2>How NxtIntern Works</h2>

  <p className="work-subtitle">
    From your first application to your dream offer — everything in one place.
  </p>

  <div className="steps">

    <div className="step">
      <div className="step-number">1</div>
      <h3>Create Account</h3>
      <p>Sign up and set up your placement dashboard.</p>
    </div>

    <div className="arrow">→</div>

    <div className="step">
      <div className="step-number">2</div>
      <h3>Track Progress</h3>
      <p>Add internship applications, DSA sheets and goals.</p>
    </div>

    <div className="arrow">→</div>

    <div className="step">
      <div className="step-number">3</div>
      <h3>Get Placed</h3>
      <p>Stay consistent and land your dream internship.</p>
    </div>

  </div>

</section>
{/* Dashboard Preview */}

<section className="dashboard-showcase">

  <div className="showcase-left">

    <h2>Your Entire Placement Journey.
      <br />
      One Dashboard.
    </h2>

    <p>
      From internship applications to DSA practice,
      resume management and career goals —
      everything stays organized in one place.
    </p>

   <button
className="primary-btn"
onClick={()=>navigate("/dashboard")}
>
Explore Dashboard
</button>
     

  </div>

  <div className="showcase-right">

    <div className="dashboard-preview">

      <div className="preview-header">
        <h3>NxtIntern Dashboard</h3>
      </div>

      <div className="preview-stats">

        <div className="preview-card">
          <h4>Applications</h4>
          <span>127</span>
        </div>

        <div className="preview-card">
          <h4>DSA Progress</h4>
          <span>82%</span>
        </div>

        <div className="preview-card">
          <h4>Resume Score</h4>
          <span>91</span>
        </div>

        <div className="preview-card">
          <h4>Goals</h4>
          <span>12</span>
        </div>

      </div>

    </div>

  </div>

</section>
{/* Testimonials */}

<section className="testimonials">

  <h2>What Students Say</h2>

  <p className="testimonial-subtitle">
    Built for students who are preparing for internships and placements.
  </p>

  <div className="testimonial-grid">

    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>

      <p>
        "Tracking internship applications became so much easier.
        Everything stays organized in one dashboard."
      </p>

      <h4>Taksh Pal</h4>

      <span>Software Engineering Aspirant</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>

      <p>
        "The DSA tracker finally helped me stay consistent every day."
      </p>

      <h4>Akshat batheja</h4>

      <span>Btech CSE Student</span>
    </div>

    <div className="testimonial-card">
      <div className="stars">⭐⭐⭐⭐⭐</div>

      <p>
        "Instead of using Excel sheets and notes,
        I manage everything with NxtIntern."
      </p>

      <h4>Aayush Raj</h4>

      <span>Third Year Student</span>
    </div>

  </div>

</section>
{/* FAQ */}

<section className="faq" id="faq">

  <h2>Frequently Asked Questions</h2>

  <p className="faq-subtitle">
    Everything you need to know before getting started.
  </p>

  <div className="faq-container">

    <div className="faq-item">
      <h3>Is NxtIntern free to use?</h3>
      <p>Yes. Version 1 is completely free for students.</p>
    </div>

    <div className="faq-item">
      <h3>Can I track multiple internship applications?</h3>
      <p>Absolutely. Add unlimited applications and monitor every stage.</p>
    </div>

    <div className="faq-item">
      <h3>Which DSA sheets are available?</h3>
      <p>Striver A2Z, Blind 75, NeetCode 150, Love Babbar and more.</p>
    </div>

    <div className="faq-item">
      <h3>Can I upload my resume?</h3>
      <p>Yes! Upload and manage multiple resumes for different roles.</p>
    </div>

  </div>

</section>
{/* CTA */}

<section className="cta">

  <h2>Ready to Land Your Dream Internship?</h2>

  <p>
    Join thousands of students preparing smarter with NxtIntern.
  </p>

  <div className="cta-buttons">

  <button
    className="primary-btn"
    onClick={() => navigate("/signup")}
  >
    Get Started
  </button>

  <button
    className="secondary-btn"
    onClick={() => navigate("/dashboard")}
  >
    View Dashboard
  </button>

</div>

</section>
<footer className="footer">

  <h2>NxtIntern</h2>

  <p>
    Built by Students, for Students ❤️
  </p>

  <div className="footer-links">

    <a href="#features">Features</a>
    <a href="#faq">FAQ</a>
    <a href="#">Privacy</a>
    <a href="#">Contact</a>

  </div>

  <p className="copyright">
    © 2026 NxtIntern. All Rights Reserved.
  </p>

</footer>


</div>

  )}
  export default Landing;