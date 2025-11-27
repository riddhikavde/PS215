import { Link } from "react-router-dom";
export const Navbar = () =>{
    const mystyle={backgroundColor:"pink",color:"blue"}

    return (
        <div>
            <nav style = {mystyle}>
                <Link to = ' '>Home</Link> &nbsp;&nbsp;
                 <Link to = '/about '>About</Link> &nbsp;&nbsp;
                  <Link to = '/contact'>Contact</Link>
            </nav>
        </div>
    )
}