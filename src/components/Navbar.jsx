import { Link } from "react-router-dom";


function Navbar(){

    return(

        <nav className="navbar">


            <h1 className="logo">
                NETFLIX
            </h1>



            <div className="nav-right">


                <Link 
                to="/"
                className="nav-link"
                >
                    Home
                </Link>



                <Link 
                to="/watchlist"
                className="nav-link"
                >
                    Watchlist
                </Link>




                <button className="signin">

                    Sign In

                </button>


            </div>


        </nav>

    )

}


export default Navbar;