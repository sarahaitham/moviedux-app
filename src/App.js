import logo from "./logo.svg";
import "./App.css";
import "./styles.css";
import Header from "./componants/Header";
import Footer from "./componants/Footer";
import MoviesGrid from "./componants/MoviesGrid";
import WatchList from "./componants/WatchList";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function App() {
  const [watchList, setWatchList] = useState([]);
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch("movies.json")
      .then((response) => response.json())
      .then((data) => setMovies(data));
  }, []);
  const toggleWatchList = (movieId) => {
    //movieId هو العنصر الي بدنا نضيفه او نحذفه
    setWatchList((prev) =>
      prev.includes(movieId)
        ? prev.filter((id) => id !== movieId) //id يمثل كل عنصر من عانصر المصفوفة
        : [...prev, movieId]
    ); //الشرط بحكي انه اذا كانت الحالة السابقة في القائمة تمتلك الفيلم فتحذفه (اذا موجود رجع المصفوفة بدون الفيلم)واذا لأ تضيفه الي القائمة
  };
  return (
    <div className="App">
      <div className="container">
        <Header />
        <Router>
          <nav>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/WatchList">WatchList</Link>
              </li>
            </ul>
          </nav>
          <Routes>
            <Route
              path="/"
              element={
                <MoviesGrid
                  watchList={watchList}
                  toggleWatchList={toggleWatchList}
                  movies={movies}
                />
              }
            />
            {/*هنا ضفناهم عشان اذا بدنا نضيف الافلام الي القائمة */}
            <Route
              path="/WatchList"
              element={
                <WatchList
                  watchList={watchList}
                  toggleWatchList={toggleWatchList}
                  movies={movies}
                />
              }
            />
            {/*هنا ضفناهم عشان اذا بدنا نحذف الافلام من القائمة */}
          </Routes>
        </Router>
      </div>
      <Footer />
    </div>
  );
}
