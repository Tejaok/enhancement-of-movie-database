import React from 'react'
import './index.css'

class Pagination extends React.Component {
  state = {page: 1}

  next = () => {
    this.setState(
      s => ({page: s.page + 1}),
      () => this.props.apiCallback(this.state.page),
    )
  }

  prev = () => {
    this.setState(
      s => ({page: Math.max(1, s.page - 1)}),
      () => this.props.apiCallback(this.state.page),
    )
  }

  render() {
    return (
      <>
        <button onClick={this.prev}>Prev</button>
        <p>{this.state.page}</p>
        <button onClick={this.next}>Next</button>
      </>
    )
  }
}


export default Pagination
