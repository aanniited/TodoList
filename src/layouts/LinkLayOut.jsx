import { Link, Outlet } from "react-router";
const LinkLayOut = () => {

    return (
        <div>  
         <Link to={"/"}> Home</Link>
         <Link to={"/about"}> About</Link>

        <Outlet/>
        
        </div>


    )
}

export default LinkLayOut 