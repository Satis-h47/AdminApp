import './LogoCmp.css'
import logo from '../assets/Images/LogoOfvitt.png'; 
export const LogoCmp = () =>{
    return <div className="header-logo">
    <img src={logo} alt="Logo" className="logo-image"/>
</div>
}