import "./App.css";

import { useEffect, useState } from "react";

import { Routes, Route } from "react-router-dom";


import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import MovieRow from "./components/MovieRow";
import TrailerModal from "./components/TrailerModal";
import SearchBar from "./components/SearchBar";


import MovieDetails from "./pages/MovieDetails";
import Watchlist from "./pages/Watchlist";


import {
    getTrendingMovies,
    getActionMovies
} from "./services/tmdb";





function Home(){


    const [trendingMovies,setTrendingMovies] = useState([]);

    const [actionMovies,setActionMovies] = useState([]);

    const [searchResults,setSearchResults] = useState([]);

    const [trailer,setTrailer] = useState(null);

    const [loading,setLoading] = useState(true);

    const [error,setError] = useState("");






    useEffect(()=>{


        async function fetchMovies(){


            try{


                const trending = await getTrendingMovies();

                const action = await getActionMovies();



                setTrendingMovies(trending);

                setActionMovies(action);


            }


            catch(err){


                console.log(err);

                setError("Something went wrong");


            }


            finally{


                setLoading(false);


            }


        }



        fetchMovies();



    },[]);






    if(loading){


        return(

            <h1 style={{
                color:"white",
                textAlign:"center",
                marginTop:"100px"
            }}>

                Loading Movies...

            </h1>

        )

    }





    if(error){


        return(

            <h1 style={{
                color:"white"
            }}>

                {error}

            </h1>

        )

    }






    return(


        <div>


            <Navbar />



            <Hero

            setTrailer={setTrailer}

            />





            <SearchBar

            setSearchResults={setSearchResults}

            />





            {

            searchResults.length > 0 &&


            <MovieRow

            title="Search Results"

            movies={searchResults}

            />


            }






            <MovieRow

            title="Trending Now"

            movies={trendingMovies}

            />







            <MovieRow

            title="Action Movies"

            movies={actionMovies}

            />







            <TrailerModal

            trailer={trailer}

            closeModal={()=>setTrailer(null)}

            />




        </div>


    )

}







function App(){


    return(


        <Routes>


            <Route

            path="/"

            element={<Home />}

            />





            <Route

            path="/movie/:id"

            element={<MovieDetails />}

            />






            <Route

            path="/watchlist"

            element={<Watchlist />}

            />




        </Routes>


    )

}




export default App;