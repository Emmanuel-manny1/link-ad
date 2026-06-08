import { Link } from "react-router-dom"

export const Banner = () => {
    return (
        <div className="billboard">
        <div className="billboard-inner">
          <h1>skip the stress of
          searching for A Reliable Private Agent</h1>
          <div>
        <Link to="/roles" className="register">Register Now</Link>
        </div>
      </div>
    </div>
    )
}