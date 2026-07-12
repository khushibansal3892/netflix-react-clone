import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import {
    getMovieDetails,
    getMovieTrailer
} from "../services/tmdb";



function MovieDetails(){


    const { id } = useParams();

    const navigate = useNavigate();


    const [movie,setMovie] = useState(null);

    const [trailer,setTrailer] = useState(null);

    const [added,setAdded] = useState(false);




    useEffect(()=>{


        async function fetchDetails(){


            const data = await getMovieDetails(id);


            setMovie(data);


            const savedMovies = JSON.parse(
                localStorage.getItem("watchlist")
            ) || [];



            const exists = savedMovies.find(
                (item)=>item.id === data.id
            );


            if(exists){

                setAdded(true);

            }


        }


        fetchDetails();


    },[id]);






    async function handleTrailer(){


        const video = await getMovieTrailer(id);



        if(video){

            setTrailer(video);

        }

        else{

            alert("Trailer not available");

        }


    }





    function addToWatchlist(){



        let watchlist = JSON.parse(

            localStorage.getItem("watchlist")

        ) || [];





        const alreadyAdded = watchlist.find(

            (item)=>item.id === movie.id

        );




        if(!alreadyAdded){


            watchlist.push(movie);



            localStorage.setItem(

                "watchlist",

                JSON.stringify(watchlist)

            );



            setAdded(true);


        }


    }






    if(!movie){


        return(

            <h1 style={{color:"white"}}>

                Loading...

            </h1>

        )

    }






    return(


        <div className="details">



            <button

            className="back-btn"

            onClick={()=>navigate("/")}

            >

            ← Back

            </button>





            <img

            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}

            alt={movie.title}

            />






            <div className="details-info">



                <h1>

                {movie.title}

                </h1>




                <p>

                ⭐ {movie.vote_average}

                </p>





                <p>

                Release Date: {movie.release_date}

                </p>





                <p>

                {movie.overview}

                </p>





                <p>

                Genres: {
                    movie.genres
                    .map((g)=>g.name)
                    .join(", ")
                }

                </p>





                <button

                className="trailer-btn"

                onClick={handleTrailer}

                >

                ▶ Watch Trailer

                </button>






                <button

                className="watch-btn"

                onClick={addToWatchlist}

                >

                {

                added ?

                "✓ Added"

                :

                "+ Watchlist"

                }

                </button>





            </div>






            {

            trailer &&



            <div className="modal">



                <div className="modal-content">



                    <span

                    className="close"

                    onClick={()=>setTrailer(null)}

                    >

                    ✖

                    </span>





                    <iframe

                    width="800"

                    height="450"

                    src={`https://www.youtube.com/embed/${trailer}`}

                    title="Trailer"

                    allowFullScreen

                    >


                    </iframe>





                </div>


            </div>


            }



        </div>


    )


}



export default MovieDetails;