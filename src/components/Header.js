import { Link } from "react-router-dom"
import './Header.css'
import { LogoCmp } from "./LogoCmp";
export const Header = () =>{
    return <div className="header">
        <LogoCmp/>
        <div className="header-routes">
                {/* <Link to="/">Home</Link> */}
                <Link className="sign-in-button" to="/SignIn">Sign In</Link>
                <Link className="sign-up-button" to="/SignUp">Sign Up</Link>
            </div>
    </div>
}