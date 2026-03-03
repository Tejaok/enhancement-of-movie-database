import React from 'react'
import Loader from 'react-loader-spinner'
import MovieCard from '../MovieCard'
import NavBar from '../NavBar'
import Pagination from '../Pagination'

const API_KEY = 'REPLACE_WITH_YOUR_KEY'

class Popular extends React.Component {
  state = {isLoading: true, data: {results: []}}

  componentDidMount() {
    this.getMovies()
  }

  formatData = d => ({
    totalPages: d.total_pages,
    results: d.results.map(movie => ({
      id: movie.id,
      title: movie.title,
      voteAverage: movie.vote_average,
      posterPath: movie.poster_path,
    })),
  })

  getMovies = async (page = 1) => {
    const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=${page}`

    const res = await fetch(url)
    const data = await res.json()
    this.setState({data: this.formatData(data), isLoading: false})
  }

  renderLoadingView = () => <Loader type="TailSpin" height={50} width={50} />

  render() {
    const {isLoading, data} = this.state

    return (
      <>
        <NavBar />
        {isLoading
          ? this.renderLoadingView()
          : data.results.map(m => <MovieCard key={m.id} movieDetails={m} />)}
        <Pagination totalPages={data.totalPages} apiCallback={this.getMovies} />
      </>
    )
  }
}

export default Popular
