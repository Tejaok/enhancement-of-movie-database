import SearchMoviesContext from '../../context/SearchMoviesContext'
import MovieCard from '../MovieCard'
import NavBar from '../NavBar'

const SearchQuery = () => (
  <SearchMoviesContext.Consumer>
    {value => {
      const {searchResponse} = value
      const results = searchResponse?.results || []

      return (
        <>
          <NavBar />
          <h1>Search Results</h1>

          <ul>
            {results.map(movie => (
              <MovieCard key={movie.id} movieDetails={movie} />
            ))}
          </ul>
        </>
      )
    }}
  </SearchMoviesContext.Consumer>
)

export default SearchQuery
