import { Eye } from "lucide-react";
import { Link } from "react-router-dom";

export const Forms = () => {
  return (
    <section className="form-container">
      <div className="form-cont">
        <div className="adlink">
          {" "}
          <img src="/images/AD-LINK.png" />{" "}
        </div>
        <div>
          <h1>Quick Login</h1>
        </div>
        <form className="form-content">

           <div className="form">
            <div className="inp email">
              <input type="text" placeholder="Email Address*" />
            </div>
          </div>


          <div className="form">
            <div className="inp">
              <input type="text" placeholder="Enter your password*" />
              <Eye className="eye" />
            </div>
          </div>
          <br />
          <div className="remember-me">
            <label>
              <input type="checkbox" />
              Remember me
            </label>
            <a className="pass" href="#">
              Forgot Password
            </a>
          </div>


         
          <div className="button">
            <Link to="/dashboard" className="sign-btn">Login</Link>
          </div>
        </form>
      </div>

    </section>
  );
};
