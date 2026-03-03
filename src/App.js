import {Route, Switch} from 'react-router-dom'
import Popular from './components/Popular'
import TopRated from './components/TopRated'
import Upcoming from './components/Upcoming'
import SearchQuery from './components/SearchQuery'

const App = () => (
  <Switch>
    <Route exact path="/" component={Popular} />
    <Route path="/top-rated" component={TopRated} />
    <Route path="/upcoming" component={Upcoming} />

    {/* ✅ REQUIRED */}
    <Route path="/search" component={SearchQuery} />
  </Switch>
)

export default App
