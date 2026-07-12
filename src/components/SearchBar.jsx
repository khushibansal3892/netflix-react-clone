import { useState } from "react";
import { searchMovies } from "../services/tmdb";


function SearchBar({setSearchResults}){


    const [query, setQuery] = useState("");



    async function handleSearch(){


        if(query.trim() === ""){
            return;
        }


        const results = await searchMovies(query);


        setSearchResults(results);


    }



    function handleKeyPress(event){

        if(event.key === "Enter"){

            handleSearch();

        }

    }



    return(

        <div className="search-box">


            <input

            type="text"

            placeholder="Search movies..."

            value={query}

            onChange={(e)=>setQuery(e.target.value)}

            onKeyDown={handleKeyPress}

            />


            <button onClick={handleSearch}>

                Search

            </button>


        </div>

    )

}


export default SearchBar;