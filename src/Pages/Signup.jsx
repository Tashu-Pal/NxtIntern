import "./Signup.css";
import { useNavigate } from "react-router-dom";

function Signup() {

  const navigate = useNavigate();

  return (
    <div className="signup-page">

      {/* Left Side */}

      <div className="signup-left">

        <h1>NxtIntern</h1>

        <h2>Create Your Account 🚀</h2>

        <p>
          Start tracking internships, DSA and your placement journey.
        </p>

        <form>

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <input
            type="password"
            placeholder="Confirm Password"
          />

         <button
  type="button"
  className="signup-btn"
  onClick={() => navigate("/dashboard")}
>
  Create Account
</button>
        </form>

        <p className="login-text">
          Already have an account?
          <span onClick={() => navigate("/login")}>
            {" "}Login
          </span>
        </p>

      </div>

      {/* Right Side */}

      <div className="signup-right">

        <div className="signup-card">

          <h3>Why NxtIntern?</h3>

          <div className="point">
            ✅ Track Internship Applications
          </div>

          <div className="point">
            ✅ Multiple DSA Sheets
          </div>

          <div className="point">
            ✅ Resume Manager
          </div>

          <div className="point">
            ✅ Goals & Analytics
          </div>

          <div className="point">
            ✅ Dark Mode
          </div>

        </div>

      </div>

    </div>
  );
}

export default Signup;