import {Link, withRouter} from 'react-router-dom'
import SearchMoviesContext from '../../context/SearchMoviesContext'

const NavBar = props => (
  <SearchMoviesContext.Consumer>
    {value => {
      const {searchInput, onChangeSearchInput, onTriggerSearchingQuery} = value

      const onClickSearch = () => {
        onTriggerSearchingQuery()
        props.history.push('/search')
      }
      return (
        <nav>
          <h1>movieDB</h1>

          <Link to="/">
            <h1>Popular</h1>
          </Link>
          <Link to="/top-rated">
            <h1>Top Rated</h1>
          </Link>
          <Link to="/upcoming">
            <h1>Upcoming</h1>
          </Link>

          <input
            type="text"
            value={searchInput}
            onChange={e => onChangeSearchInput(e.target.value)}
          />

          <button type="button" onClick={onClickSearch}>
            Search
          </button>
        </nav>
      )
    }}
  </SearchMoviesContext.Consumer>
)

export default withRouter(NavBar)
