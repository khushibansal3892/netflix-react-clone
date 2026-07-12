import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { 
    getTrendingMovies,
    getMovieTrailer
} from "../services/tmdb";


function Hero({setTrailer}){


    const [movie,setMovie] = useState(null);

    const navigate = useNavigate();



    useEffect(()=>{


        async function fetchMovie(){


            const movies = await getTrendingMovies();


            setMovie(movies[0]);


        }


        fetchMovie();


    },[]);




    async function playTrailer(){


        const trailer = await getMovieTrailer(movie.id);


        if(trailer){

            setTrailer(trailer);

        }

        else{

            alert("Trailer not available");

        }


    }




    if(!movie){


        return(

            <h2 style={{color:"white"}}>

                Loading...

            </h2>

        )

    }




    return(


        <section

        className="hero"

        style={{

            backgroundImage:

            `linear-gradient(to right, black, transparent),
            url(https://image.tmdb.org/t/p/original${movie.backdrop_path})`

        }}

        >



            <div className="hero-content">


                <h1>

                {movie.title}

                </h1>



                <p>

                {movie.overview}

                </p>



                <button

                onClick={playTrailer}

                >

                ▶ Play

                </button>




                <button

                onClick={()=>navigate(`/movie/${movie.id}`)}

                >

                More Info

                </button>



            </div>



        </section>


    )

}


export default Hero;