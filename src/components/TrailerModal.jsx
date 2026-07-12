function TrailerModal({ trailer, closeModal }) {


    if(!trailer){
        return null;
    }


    return (

        <div className="modal">


            <div className="modal-content">


                <span 
                className="close"
                onClick={closeModal}>
                    ✖
                </span>


                <iframe

                width="800"
                height="450"

                src={`https://www.youtube.com/embed/${trailer}`}

                title="Trailer"

                allowFullScreen>

                </iframe>


            </div>


        </div>

    )


}


export default TrailerModal;