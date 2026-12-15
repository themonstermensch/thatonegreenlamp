function PosterLink({poster, medium}) {
    let genID = Math.random().toString(16).slice(2);

    let link = ""
    switch (poster.medium) {
        case "movie":
            link = '/movies/'+poster.title+" ("+poster.year+")";
            break
        case "game":
            link = '/games/'+poster.title+" ("+poster.year+")";
            break
        case "tv":
            link = '/tv/'+poster.title+" ("+poster.year+")";
    }

    function handleClick() {
        switch (poster.medium) {
            case "movie":
                window.location.href = '/movies/'+poster.title+" ("+poster.year+")";
                break
            case "game":
                window.location.href = '/games/'+poster.title+" ("+poster.year+")";
                break
            case "tv":
                window.location.href = '/tv/'+poster.title+" ("+poster.year+")";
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
            <a href={link}>
                <div className="posterContainer"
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
            </a>
    );
    
};

export default PosterLink