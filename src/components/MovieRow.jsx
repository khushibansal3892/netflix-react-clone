import { useNavigate } from "react-router-dom";


function MovieRow({title, movies}){


    const navigate = useNavigate();



    return(

        <section className="row">


            <h2>{title}</h2>


            <div className="movies">


                {
                    movies.map((movie)=>(


                        <div

                        className="movie-card"

                        key={movie.id}

                        onClick={()=>navigate(`/movie/${movie.id}`)}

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


        </section>

    )

}


export default MovieRow;