import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/style.css";
import logo from "../assets/images/logo_pic-removebg-preview.png";

function ForgetPassword() {
  const [email, setEmail] = useState("");

  const sendResetLink = async () => {
    console.log(email);

    // API call later
  };

  return (
    <div className="container-fluid container-block">
      <div className="main-block">
        <div>
          <img src={logo} alt="logo" width="100" />
        </div>

        <div className="heading-block">
          <h1>Forgot Password?</h1>
          <p>
            Enter your registered email address and we will send you a reset
            link
          </p>
        </div>

        <div className="form-block">
          <form>
            <div className="inputfield-block">
              <label htmlFor="email">Email Address</label>

              <i className="ri-mail-line"></i>

              <input
                type="email"
                id="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </form>
        </div>
        <form className="form-button" onSubmit={sendResetLink}>
          <div className="button-block">
            <button type="submit" onClick={sendResetLink}>
              Send Reset Link
            </button>
          </div>
        </form>
        <div className="or-block">OR</div>

        <div className="sign-block">
          <Link to="/">Back to Login</Link>
        </div>
      </div>
    </div>
  );
}

export default ForgetPassword;
