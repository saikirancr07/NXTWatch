import {Link} from "react-router-dom"
import "./index.css"


const Header = () => {
    return (
        <div className="back">
            <Link to="/" ><p className="mar">Home</p></Link>
            <Link to="/About" ><p className="mar">About</p></Link>
            <Link to="/Contact" ><p>Contact</p></Link>
        </div>
    )
}

export default Header