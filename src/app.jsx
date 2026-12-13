import './App.css';
import { Route, Routes } from "react-router-dom";
import { useParams } from "react-router";

import Header from "./header.jsx"
import NavBar from './navbar.jsx';
import Footer from "./footer.jsx"

import RandomLamp from './randomLamp.jsx';
import PosterPage from "./PosterPage.jsx";
import LampMedia from "./lampMedia.jsx";
import Art from "./art.jsx";
import Web from "./web.jsx";

import About from "./about.jsx";
import AboutUs from "./aboutus.jsx";
import Submit from "./submit.jsx";

import LampNotFound from "./lampNotFound.jsx";
import Leaderboard from "./Leaderboard.jsx"

function App() {
    return (
      <div className='App'>
        <section id="top-section">
            <Header />
            <div className="mid-container">
              <NavBar />
              <div className="ultracontainer">
                <Routes>
                    <Route path="/" element={<RandomLamp />} />
                    <Route path="/movies/" element={<PosterPage medium={"movie"} />} />
                    <Route path="/movies/:movie" element={<LampMedia />} />
                    <Route path="/tv/" element={<PosterPage medium={"tv"} />} />
                    <Route path="/tv/:show" element={<LampMedia />} />
                    <Route path="/television/" element={<PosterPage medium={"tv"} />} />
                    <Route path="/television/:show" element={<LampMedia />} />
                    <Route path="/games/" element={<PosterPage medium={"game"} />} />
                    <Route path="/games/:game" element={<LampMedia />} />
                    <Route path="/art/" element={<Art />} />
                    <Route path="/web/" element={<Web />} />
                    <Route path="/webcontent/" element={<Web />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/aboutus" element={<AboutUs />} />
                    <Route path="/submit" element={<Submit />} />
                    <Route path="/leaderboard/" element={<Leaderboard />} />
                    <Route path="/all/" element={<PosterPage medium={"all"} />} />
                    <Route path="*" element={<LampNotFound />} />
                </Routes>
              </div>
          </div>
        </section>
        <Footer />
      </div>
    )
}

export default App
