import React from 'react'

const suggestions = ({ onSelect }) => {
    const suggestionList = [
        "🔎 Need help with X",
        "🙏🏻 Need help with Y",
        "✏️ Need help with Z",
        "🚀 Need help with A",
        "🏃🏻‍ Need help with B"
      ];



  return (
    <div className="suggestion-options">
        {suggestionList.map((suggestion, index) => (
        <button key={index} onClick={() => onSelect(suggestion)} className="suggestion-btn">
          {suggestion}
        </button>
      ))}
    </div>
  )
}

export default suggestions
