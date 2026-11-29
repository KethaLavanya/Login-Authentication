import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/style.css";
import logo from "../assets/images/logo_pic-removebg-preview.png";

function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const resetPassword = async () => {
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    console.log({
      password,
      confirmPassword,
    });

    // API call later
  };

  return (
    <div className="container-fluid container-block">
      <div className="main-block">
        <div>
          <img src={logo} alt="logo" width="100" />
        </div>

        <div className="heading-block">
          <h1>Reset Password</h1>
          <p>Enter your new password below.</p>
        </div>

        <div className="form-block">
          <form>
            <div className="inputfield-block">
              <label htmlFor="password">New Password</label>

              <i className="ri-lock-2-line"></i>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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
                placeholder="Confirm password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
          </form>
        </div>
        <form className="form-button" onSubmit={resetPassword}>
          <div className="button-block">
            <button type="submit" onClick={resetPassword}>
              Reset Password
            </button>
          </div>
        </form>
        <div className="sign-block">
          <Link to="/">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
