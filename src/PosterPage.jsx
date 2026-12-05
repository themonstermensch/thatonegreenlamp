import {allPosters} from './posters.js'
import './posters.css'
import PosterLink from './posterLink.jsx'
import PosterBanner from "./PosterBanner.jsx"
import PosterNavBar from "./posterNavBar.jsx"
import './pagenavstyles.css'

import {useRef, useEffect, useState} from 'react';

function PosterPage({medium}) {
        const [page, setPage] = useState({
          current: 0, 
          perPage: 30
        });

        function trimName(name) {
            return name.replace(/^A |^The /g, '')
          }
        
        function getPosters(medium, current_page) {
          let posters = []
          let filteredPosters = []
          if(medium == "all") {
            filteredPosters = allPosters
          } else {
            filteredPosters = allPosters.filter((poster) => poster.medium == medium)
          }

          /* Alphabetical name sort excluding "A " and "The " */
          filteredPosters = filteredPosters.sort((a, b) => trimName(a.title).localeCompare(trimName(b.title)))
          
          filteredPosters.map(poster => {
                    if(page.perPage == 2000000) {
                      posters.push(poster)
                    } else if(filteredPosters.indexOf(poster) >= current_page * page.perPage && 
                      filteredPosters.indexOf(poster) < (current_page+1) * page.perPage) {
                      posters.push(poster)
                    }
                })

          return posters
        }

        return (
          <div className="poster-area">
                <div className="poster-banner-container">
                  <PosterBanner
                    medium={medium}
                  />
                </div>
                <PosterNavBar
                  allPosters={allPosters}
                  medium={medium}
                  page={page}
                  setPage={setPage}
                />
                <div className="poster-wrap">
                  {getPosters(medium, page.current).map(poster => {
                      return(
                          <PosterLink
                            poster={poster}
                            medium={medium}
                          />
                      )})}
                </div>
            </div>
        )
}
export default PosterPage

