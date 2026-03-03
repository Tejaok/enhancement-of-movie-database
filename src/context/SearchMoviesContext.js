import React from 'react'

const SearchMoviesContext = React.createContext({
  searchResponse: {results: []},
  apiStatus: 'INITIAL',
  searchInput: '',
  onChangeSearchInput: () => {},
  onTriggerSearchingQuery: () => {},
})

export default SearchMoviesContext
