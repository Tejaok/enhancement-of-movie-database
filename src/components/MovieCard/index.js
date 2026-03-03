import {Link} from 'react-router-dom'
import './index.css'

const MovieCard = ({movieDetails}) => {
  const {id, title, posterPath, voteAverage} = movieDetails

  return (
    <li className="movie">
      <img
        src={`https://image.tmdb.org/t/p/w500${posterPath}`}
        alt={title}
        className="poster-size"
      />

      {/* ✅ heading required for test */}
      <h2>{title}</h2>

      <p>{voteAverage}</p>

      <Link to={`/movie/${id}`}>
        <button type="button" className="view-details">
          View Details
        </button>
      </Link>
    </li>
  )
}

export default MovieCard
