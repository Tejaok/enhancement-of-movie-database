import React, {Component} from 'react'
import NavBar from '../NavBar'
import MovieCard from '../MovieCard'
import Pagination from '../Pagination'

const API_KEY = 'YOUR_API_KEY_HERE'

class TopRated extends Component {
  state = {
    moviesData: {results: [], totalPages: 1},
    isLoading: true,
  }

  componentDidMount() {
    this.getTopRatedMovies()
  }

  getTopRatedMovies = async (page = 1) => {
    const apiUrl = `https://api.themoviedb.org/3/movie/top_rated?api_key=${API_KEY}&language=en-US&page=${page}`

    const response = await fetch(apiUrl)
    const data = await response.json()

    const formattedData = {
      totalPages: data.total_pages,
      results: data.results.map(m => ({
        id: m.id,
        title: m.title,
        voteAverage: m.vote_average,
        posterPath: m.poster_path,
      })),
    }

    this.setState({
      moviesData: formattedData,
      isLoading: false,
    })
  }

  renderLoadingView = () => <p>Loading...</p>

  renderMovies = () => {
    const {moviesData} = this.state

    return moviesData.results.map(movie => (
      <MovieCard key={movie.id} movieDetails={movie} />
    ))
  }

  render() {
    const {isLoading, moviesData} = this.state

    return (
      <>
        <NavBar />

        <h1>Top Rated</h1>

        {isLoading ? this.renderLoadingView() : this.renderMovies()}

        <Pagination
          totalPages={moviesData.totalPages}
          apiCallback={this.getTopRatedMovies}
        />
      </>
    )
  }
}

export default TopRated
