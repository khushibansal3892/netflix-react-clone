import { useEffect, useState } from "react";


function Watchlist(){


    const [movies,setMovies] = useState([]);



    useEffect(()=>{


        const savedMovies = JSON.parse(

            localStorage.getItem("watchlist")

        ) || [];


        setMovies(savedMovies);


    },[]);





    return(


        <div className="watchlist">


            <h1>
                My Watchlist ⭐
            </h1>



            {

            movies.length === 0 ?


            (

                <h2>

                    No movies added yet

                </h2>


            )


            :


            (

                <div className="movies">


                {

                movies.map((movie)=>(


                    <div

                    className="movie-card"

                    key={movie.id}

                    >


                        <img

                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}

                        alt={movie.title}

                        />



                        <h3>

                        {movie.title}

                        </h3>



                        <p>

                        ⭐ {movie.vote_average}

                        </p>



                    </div>


                ))

                }


                </div>

            )

            }


        </div>


    )

}


export default Watchlist;