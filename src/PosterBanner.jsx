function PosterBanner({medium}) {

        let bannerText = medium

        switch (medium) {
          case "all":
            bannerText = "All Media"
            break
          case "movie":
            bannerText = "Movies"
            break
          case "tv":
            bannerText = "Television"
            break
          case "game":
            bannerText = "Games"
            break
        }
  
        let paths = {
          movie: [
            "assets/moviebanner.png",
          ],
          game: [
            "assets/gamebanner.png"
          ],
          tv: [
            "assets/showbanner.png"
          ],
          all: []
        }
          let mediumArray = ["movie", "game", "tv"]
          mediumArray.forEach(indiMedium => {
            paths[indiMedium].forEach(path => {
              paths.all.push(path)
            });
          });
        let bannerPath = paths[medium][Math.floor(Math.random() * paths[medium].length)]
        
        return (
                  <div className="poster-banner">
                    <img className="poster-bannerImage" src={bannerPath}/>
                    <h3 className="poster-banner-title">{bannerText}</h3>
                  </div>
        )
}
export default PosterBanner

