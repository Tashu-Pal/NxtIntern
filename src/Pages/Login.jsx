import "./Login.css";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  return (
    <div className="login-page">


      {/* Left Side */}
      <div className="login-left">

        <h1>NxtIntern</h1>

        <h2>Welcome Back 👋</h2>

        <p>
          Continue your placement journey with one dashboard.
        </p>

        <form>

          <input
            type="email"
            placeholder="Email Address"
          />

          <input
            type="password"
            placeholder="Password"
          />

          <div className="forgot">
            Forgot Password?
          </div>
<button
  type="button"
  className="login-btn"
  onClick={() => navigate("/dashboard")}
>
  Sign In
</button>
        </form>

        <div className="divider">
          <span>OR</span>
        </div>

        <button className="google-btn">
          Continue with Google
        </button>

        <p className="signup-text">
  Don't have an account?
  <span onClick={() => navigate("/signup")}>
    {" "}Sign Up
  </span>
</p>
      </div>

      {/* Right Side */}

      <div className="login-right">

        <div className="login-card">

          <h3>Your Career Dashboard</h3>

          <div className="login-stat">
            <span>Applications</span>
            <strong>127</strong>
          </div>

          <div className="login-stat">
            <span>DSA Progress</span>
            <strong>82%</strong>
          </div>

          <div className="login-stat">
            <span>Resume Score</span>
            <strong>91</strong>
          </div>

          <div className="login-stat">
            <span>Goals</span>
            <strong>12</strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;