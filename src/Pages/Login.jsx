import { useState } from "react";
import backendApi from "../Utils/httpClient";
import { useNavigate } from "react-router-dom";
import "../assets/css/style.css";
import logo from "../assets/images/logo_pic-removebg-preview.png";

function Login() {
  const [showPassword, setPassword] = useState(false);
  const [login, setLogin] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const togglePassword = () => {
    setPassword(!showPassword);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLogin((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async () => {
    setError("");
    setLoading(true);
    try {
      const response = await backendApi.post("/users/login", {
        email: login.email,
        password: login.password,
      });
      const { success, data } = response.data;
      if (success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data));
        navigate("/dashboard");
      }
    } catch (error) {
      const message =
        error.response?.data?.message || "Login failed.Please try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-fluid container-block">
      <div className="main-block">
        {/* LOGO */}
        <div>
          <img src={logo} alt="logo" width="100" />
        </div>

        {/* HEADING */}
        <div className="heading-block">
          <h1>Welcome Back!</h1>
          <p>Sign in to continue to your account</p>
        </div>

        {/* FORM */}
        <div className="form-block">
          <form>
            {/* EMAIL */}
            <div className="inputfield-block">
              <label>Email Address</label>
              <i className="ri-mail-line"></i>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={login.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* PASSWORD */}
            <div className="inputfield-block">
              <label>Password</label>
              <i className="ri-lock-2-line"></i>

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={login.password}
                onChange={handleChange}
                required
              />

              <i
                className={showPassword ? "ri-eye-line" : "ri-eye-off-line"}
                onClick={togglePassword}
              ></i>
            </div>
          </form>
        </div>

        {/* LINKS */}
        <div className="block">
          <div className="forgot-block">
            <a href="/reset-password">Reset password?</a>
          </div>

          <div className="forgot-block">
            <a href="/forget-password">Forgot password?</a>
          </div>
        </div>

        {/* BUTTON */}
        <div className="button-block">
          <button type="button" onClick={handleLogin} disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>

        {/* OR */}
        <div className="or-block">OR</div>

        {/* GOOGLE */}
        <div className="google-block">
          <p>Login with Google</p>
        </div>

        {/* REGISTER */}
        <div className="sign-block">
          Don't have an account?
          <a href="/register"> Sign Up</a>
        </div>
        {error && <p className="error-message">{error}</p>}
      </div>
    </div>
  );
}

export default Login;
