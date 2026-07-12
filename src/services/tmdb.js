const API_KEY = "899a42861635d1136b5964bfd527359a";

const BASE_URL = "https://api.themoviedb.org/3";


export async function getTrendingMovies(){

    const response = await fetch(
        `${BASE_URL}/trending/movie/day?api_key=${API_KEY}`
    );


    const data = await response.json();


    return data.results;

}


export { API_KEY, BASE_URL };


export async function getActionMovies(){

    const response = await fetch(
        `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=28`
    );


    const data = await response.json();


    return data.results;

}


export async function getMovieTrailer(movieId){


    const response = await fetch(
        `${BASE_URL}/movie/${movieId}/videos?api_key=${API_KEY}`
    );


    const data = await response.json();


    const trailer = data.results.find((video)=>{

        return (
            video.site === "YouTube" &&
            (video.type === "Trailer" || video.type === "Teaser")
        );

    });


    return trailer ? trailer.key : null;


}

export async function searchMovies(query){

    const response = await fetch(
        `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`
    );


    const data = await response.json();


    return data.results;

}


export async function getMovieDetails(movieId){


    const response = await fetch(

        `${BASE_URL}/movie/${movieId}?api_key=${API_KEY}`

    );


    const data = await response.json();


    return data;


}