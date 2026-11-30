import { Component } from 'react'

class Image extends Component {
  render() {
    return (
      <img
        src={this.props.Imagine1}
        alt={this.props.logoiniziale}
        width="256"
      />
    )
  }
}

export default Image