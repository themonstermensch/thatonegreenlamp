import {useEffect, useState} from 'react'

function PosterNavBar({allPosters, medium, page, setPage}) {
            
            const [showText, setShowText] = useState("Show All");
           
            let filteredPosters = []
            if(medium == "all") {
                filteredPosters = allPosters  
            } else {
                filteredPosters = allPosters.filter((poster) => poster.medium == medium)
            }
            
            function switchDisplay() {
                if(page.perPage == 2000000) {
                    setPage({current: page.current, perPage: 30})
                    determineArrowOpacity(page.current, 30)
                    setShowText("Show All")
                } else {
                    setPage({current: page.current, perPage: 2000000})
                    determineArrowOpacity(page.current, 2000000)
                    setShowText("Show Less")
                }
            }
        
            function moveRight() {
                if((page.current + 1) * page.perPage < filteredPosters.length) {
                    determineArrowOpacity(page.current+1, 30)
                    setPage({current: page.current +1, perPage: page.perPage})
                }
            }

            function moveLeft() {
                if(page.current != 0) {
                    determineArrowOpacity(page.current-1, 30)
                    setPage({current: page.current -1, perPage: page.perPage})
                }
                
            }

            function determineArrowOpacity(currentPage, perPage) {
                let leftie = document.getElementById("navLeft")
                if(currentPage == 0 || perPage == 2000000) {
                    leftie.className = "navArrow hidden"
                } else {
                    leftie.className = "navArrow"
                }
                let rightie = document.getElementById("navRight")
                if(perPage == 2000000 || (currentPage + 1) * perPage >= filteredPosters.length) {
                    rightie.className = "navArrow hidden"

                } else {
                    rightie.className = "navArrow"
                }
            }

            if(filteredPosters.length >= 30){
                return(
                <div className="posterNavBar">
                  <button 
                    onClick={moveLeft} 
                    id="navLeft" 
                    className="navArrow hidden"
                    >&#8592;</button>
                  <p onClick={switchDisplay} id="pageDisplayButton">{showText}</p>
                  <button
                    onClick={moveRight} 
                    id="navRight" 
                    className="navArrow"
                    >&#8594;</button>
                </div>
                )
            } 

            

}

export default PosterNavBar
