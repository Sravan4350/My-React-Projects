import { useState } from "react"
import './index.css'

const CharacterCount = () => {

  const [maxLength, setMaxLength] = useState(10)
  const [input, setInput] = useState("")

  const onChangeInput = (event) => {
    setInput(event.target.value)
  }

  const setCustomInput = (event) => {
    setMaxLength(Number(event.target.value))
  }

  const isExceeded = input.length > maxLength
  const isNearLimit = input.length >= maxLength * 0.9

  return (
    <div className="container">

      <h1 className="title">Character Count</h1>

      <p className="subtitle">
        Track your input length with live character warnings.
      </p>

      <div className="input-group">
        Max length:
        <input
          className="number-input"
          value={maxLength}
          onChange={setCustomInput}
          type="number"
          min="0"
          max="1000"
        />
      </div>

      <textarea
        className="textarea"
        onChange={onChangeInput}
        value={input}
        placeholder="Start Typing"
        rows={5}
      />

      <p className="counter">
        {input.length}/{maxLength}
      </p>

      {isExceeded && (
        <p className="error">
          Character Limit exceeded by {input.length - maxLength}
        </p>
      )}

      {isNearLimit && !isExceeded && (
        <p className="warning">
          You are close to the limit
        </p>
      )}

    </div>
  )
}

export default CharacterCount
