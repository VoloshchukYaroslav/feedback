import { Component } from 'react'

export default class FeedbackOptions extends Component {
  render() {
    const { options, onLeaveFeedback } = this.props
    return (
      <div>
        {options.map(option => (
          <button key={option} type="button" onClick={() => onLeaveFeedback(option)}>
            {option[0].toUpperCase() + option.slice(1)}
          </button>
        ))}
      </div>
    )
  }
}