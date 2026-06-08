import { Eye } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export const Form = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section className="form-container">
      <div className="form-cont">
        <div className="adlink">
          {" "}
          <img src="/images/AD-LINK.png" />{" "}
        </div>
        <div>
          <h1 className="font-semibold text-xl">Create An Account</h1>
        </div>
        <form className="form-content">
          <div className="form">
            <div className="inp name">
              <input type="text" placeholder="Agency Name*" />
            </div>
          </div>

          <div className="form">
            <div className="inp email">
              <input type="text" placeholder="Email Address*" />
            </div>
          </div>

          <div className="form">
            <div className="inp">
              <input type="text" placeholder="Company/Business Name*" className="w-full"/>
            </div>
          </div>

          <div className="form">
            <div className="inp">
              <input type="text" placeholder="Phone Number*" />
            </div>
          </div>

          <div className="form">
            <div className="inp">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password*"
              />
              <div onClick={() => setShowPassword(!showPassword)}>
                <Eye className="eye" />
              </div>
            </div>
          </div>

          <div className="form">
            <div className="inp">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Confirm Password*"
              />
              <div onClick={() => setShowPassword(!showPassword)}>
                <Eye className="eye" />
              </div>
            </div>
          </div>

          <div className="button">
            <Link to="/dashboard" className="sign-btn">
              Register
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
};
