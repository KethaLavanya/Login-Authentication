import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/style.css";
import logo from "../assets/images/logo_pic-removebg-preview.png";

function Register() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const registerUser = async () => {
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log(formData);

    // API call later
  };

  return (
    <div className="container-fluid container-block">
      <div className="main-block">
        <div>
          <img src={logo} alt="logo" width="100" />
        </div>

        <div className="heading-block">
          <h1>Create Account</h1>
          <p>Sign up to get started</p>
        </div>

        <div className="form-block">
          <form>
            <div className="inputfield-block">
              <label htmlFor="fullName">Full Name</label>
              <i className="ri-user-line"></i>

              <input
                type="text"
                name="fullName"
                placeholder="Enter your full name"
                value={formData.fullName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="inputfield-block">
              <label htmlFor="email">Email Address</label>
              <i className="ri-mail-line"></i>

              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="inputfield-block">
              <label htmlFor="password">Password</label>
              <i className="ri-lock-2-line"></i>

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />

              <i
                className={showPassword ? "ri-eye-line" : "ri-eye-off-line"}
                onClick={() => setShowPassword(!showPassword)}
              ></i>
            </div>

            <div className="inputfield-block">
              <label htmlFor="confirmPassword">Confirm Password</label>

              <i className="ri-lock-2-line"></i>

              <input
                type={showPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>
          </form>
        </div>
        <form className="form-button" onSubmit={registerUser}>
          <div className="button-block">
            <button type="submit" onClick={registerUser}>
              Register
            </button>
          </div>
        </form>

        <div className="or-block">OR</div>

        <div className="google-block">
          <p>Login with Google</p>
        </div>

        <div className="sign-block">
          Already have an account?
          <Link to="/"> Login</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
