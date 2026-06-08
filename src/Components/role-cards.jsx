import { Link } from "react-router-dom"

export const RoleCards = ({img, title, description } ) => {
    return (
        <div className="role-card">
            <img className="person" src={img} alt=""/>
             <h1 className="role-title">{title}</h1>
             <p className="role-description">{description}</p>
             <Link to="/registration" className="sect">Select</Link>
        </div>
    )
}