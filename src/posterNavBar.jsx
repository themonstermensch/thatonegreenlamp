function PosterNavBar({allPosters, medium, page, setPage}) {
            let filteredPosters = []
            if(medium == "all") {
                filteredPosters = allPosters  
            } else {
                filteredPosters = allPosters.filter((poster) => poster.medium == medium)
            }
            
            function showAll() {
                setPage({current: page.current, perPage: 2000000})
            }

            function showLess() {
                setPage({current: page.current, perPage: 30})
            }
        
            function moveRight() {
                if((page.current + 1) * page.perPage < filteredPosters.length) {
                    setPage({current: page.current +1, perPage: page.perPage})
                }
            }

            function moveLeft() {
                if(page.current != 0) {
                    setPage({current: page.current -1, perPage: page.perPage})
                }
            }

            

            if(filteredPosters.length >= page.perPage){
                return(
                <div className="posterNavBar">
                  <button onClick={moveLeft} id="navLeft" className="navArrow">&#8592;</button>
                  <p onClick={showAll} className="showAllButton">Show All</p>
                  <button onClick={moveRight} id="navRight" className="navArrow">&#8594;</button>
                </div>
                )
            } else if (page.perPage == 2000000) {
                return(
                <div className="posterNavBar">
                  <button onClick={moveLeft} id="navLeft" className="navArrow">&#8592;</button>
                  <p onClick={showLess} className="showAllButton">Show Less</p>
                  <button onClick={moveRight} id="navRight" className="navArrow">&#8594;</button>
                </div>
                )
            }else {
                return(<></>)
            }

            

}

export default PosterNavBar
