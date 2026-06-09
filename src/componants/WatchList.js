import React from "react";
import "../styles.css";
import MovieCard from "./MovieCard";

export default function WatchList({ movies, watchList, toggleWatchList }) {
  return (
    <div>
      <h1 className="title">your WAtchList</h1>

      <div className="WatchList">
        {watchList.map((id) => { //فيلم موجود في قائمة المشاهدid يمرّ على كل   .
          const movie = movies.find((movie) => movie.id === id); //يجيب بيانات الفيلم الكاملة من مصفوفة كل الأفلام.
          //find تبحث داخل المصفوفة وترجع أول عنصر يحقق الشرط.
          return (
            <MovieCard //لكل فيلم، ينشئ بطاقة <MovieCard> ويمرر لها:
              key={id}
              movie={movie} // movie → بيانات الفيلم.
              toggleWatchList={toggleWatchList} // toggleWatchList → دالة الإضافة/الإزالة.
              isWatchListed={true} // isWatchListed={true} → لأنه أصلًا داخل القائمة.
            /> 
          );
        })}
      </div>
    </div>
  );
}
