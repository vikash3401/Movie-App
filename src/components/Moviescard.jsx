import React from 'react'

const Moviescard = ({movie:{Title,Year,imdbID,Poster}}) => {
  return (
    <div key={imdbID} className="movie-card">
      <img
            src={
              Poster !== "N/A"
                ? Poster
                : "https://via.placeholder.com/300x450"
            }
            alt={Title}
            
          />
          <div className="movie-info">
            <h3>{Title}</h3>
            <p className='text-white'>{Year}</p>
          </div>
    </div>
  )
}

export default Moviescard
