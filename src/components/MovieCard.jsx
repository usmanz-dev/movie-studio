import React from "react";

const MovieCard = ({ allMovieData }) => {
  return (
    <div className="w-full px-3">
      <div
        className="
          grid
          grid-cols-1       
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          gap-4
        "
      >
        {allMovieData.map((item, index) => {
          const { Poster, Title, Year } = item;

          return (
            <div
              key={index}
              className="bg-[#40407a] rounded-xl p-3"
            >
              <img
                src={Poster}
                alt={Title}
                className="w-full object-cover rounded-lg"
              />

              <h2 className="text-white text-lg font-semibold mt-3">
                {Title}
              </h2>

              <p className="text-gray-300 text-sm">
                Year: {Year}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MovieCard;
