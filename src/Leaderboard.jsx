import { lamps } from './lamplist.js'
import Banner from './banner.jsx'
import "./Leaderboard.css"

function Leaderboard() {
            let scores = {};
            let lampTracker = {};
            lamps.forEach(lamp => {
                if(lampTracker[lamp.title+ " " +lamp.year]) {
                    lampTracker[lamp.title+ " " +lamp.year].totalLamps += 1;
                } else {
                    lampTracker[lamp.title+ " " +lamp.year] = {
                        totalLamps: 1,
                        breakdown: {}
                    };
                }

                if(lampTracker[lamp.title+ " " +lamp.year].breakdown[lamp.submittedBy]) {
                    lampTracker[lamp.title+ " " +lamp.year].breakdown[lamp.submittedBy] += 1;
                } else {
                    lampTracker[lamp.title+ " " +lamp.year].breakdown[lamp.submittedBy] = 1;
                }
                
            });
            
            for (let media in lampTracker) {
                let submissions = lampTracker[media].breakdown;
                let mostSubmissions = Object.keys(submissions).reduce((a, b) => submissions[a] > submissions[b] ? a : b);
                if(scores[mostSubmissions]) {
                    scores[mostSubmissions] += 1;
                } else {
                    scores[mostSubmissions] = 1;
                }
            }
            /* convert scores into array so they are sortable */
            let leaderboard = []

            for (var submitter in scores) {
                leaderboard.push([submitter, scores[submitter]]);
            }    

            leaderboard.sort(function(a, b) {
                return a[1] - b[1];
            }).reverse()

            return (
                <>
                    <Banner />
                    <div className="leaderboard">
                        {leaderboard.map((sub) => {
                            return (
                                <div className="score">{sub[0]}: {sub[1]}</div>
                            )
                        })}
                    </div>
                    <Banner />
                </>
            )
}

export default Leaderboard
