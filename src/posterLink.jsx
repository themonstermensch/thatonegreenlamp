function PosterLink({poster, medium}) {
    let genID = Math.random().toString(16).slice(2);

    function handleClick() {
        switch (poster.medium) {
            case "movie":
                window.location.replace('/movies/'+poster.title+" ("+poster.year+")");
                break
            case "game":
                window.location.replace('/games/'+poster.title+" ("+poster.year+")");
                break
            case "tv":
                window.location.replace('/tv/'+poster.title+" ("+poster.year+")");
        }
    }

    function displayInfo(id) {
            let posterID = "poster-"+id
            let poster = document.getElementById(posterID)
            poster.style.filter = "brightness(35%)";
            let containerID = "poster-container-" + id;
            let infoID = "infoCo-"+ id;
            const container = document.getElementById(containerID);
            const info = document.getElementById(infoID);
            info.style.opacity = 1.0
        };

    function unDisplayInfo(id) {
            let posterID = "poster-"+id
            let poster = document.getElementById(posterID)
            poster.style.filter = "brightness(100%)";
            let infoID = "infoCo-"+ id
            const info = document.getElementById(infoID);
            info.style.opacity = 0.0
        };

    function handleHover() {
        displayInfo(genID)
    }

    function handleUnhover() {
        unDisplayInfo(genID)
    }

        return (
            <div className="posterContainer"
                onClick={handleClick}
                onMouseEnter={handleHover}
                onMouseLeave={handleUnhover}>
                    <img
                    className="poster"
                    id={"poster-"+genID} 
                    src={poster.src} 
                    alt={poster.title + " " + poster.year}
                        />
                    <div className="infoContainer" id={"infoCo-"+genID}>
                        <p className="mediaTitle">{poster.title}</p>
                        <p className="mediaYear">{"("+poster.year+")"}</p>
                    </div>
            </div>
    );
    
};

export default PosterLink