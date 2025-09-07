import { Link } from "react-router-dom"


const Nav = () => {
  return (
    <div>
        
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/test">Test</Link>
    </div>
  )
}   
export default Nav