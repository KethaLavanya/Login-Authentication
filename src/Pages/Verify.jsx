import { useState } from "react";
import { Link } from "react-router-dom";
import "../assets/css/style.css";
import logo from "../assets/images/logo_pic-removebg-preview.png";

function Verify() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const handleChange = (value, index) => {
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
  };

  const verifyOtp = async () => {
    const otpCode = otp.join("");

    console.log("OTP:", otpCode);

    // API call later
  };

  return (
    <div className="container-fluid container-block">
      <div className="main-block">
        <div>
          <img src={logo} alt="logo" width="100" />
        </div>

        <div className="heading-block">
          <h1>Verify Your Email</h1>
          <p>We have sent a 6-digit verification code to your email address</p>
        </div>

        <div className="form-block">
          <div className="form">
            {otp.map((digit, index) => (
              <div className="inputfield" key={index}>
                <input
                  type="text"
                  maxLength="1"
                  value={digit}
                  onChange={(e) => handleChange(e.target.value, index)}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="sign-block">
          Don't receive the code?
          <Link to="/register"> Resend Code</Link>
        </div>
        <form className="form-button" onSubmit={verifyOtp}>
          <div className="button-block">
            <button type="submit" onClick={verifyOtp}>
              Verify
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Verify;
