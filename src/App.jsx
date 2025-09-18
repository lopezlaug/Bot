// import botIcon from './assets/bot-icon.svg';
import chevron from './assets/chevron.svg';
import ChatbotIcon from './components/ChatbotIcon';
import ChatbotIconWhite from './components/ChatbotIconWhite';
import ChevronWhiteDown from './components/ChevronWhiteDown';
import ChatbotIconOpen from './components/ChatbotIconOpen';
import ChatForm from './components/ChatForm';
import ChatMessage from './components/ChatMessage';
import { useState } from 'react';
import CloseIcon from './components/CloseIcon';
import Suggestions from './components/suggestions';

const App = () => {
  const [chatHistory, setChatHistory] = useState([]);
  const [showChatbot, setShowChatbot] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);


  const handleSuggestionClick = (suggestionText) => {
    // Add suggestion as a user message
    setChatHistory(prev => [
      ...prev,
      { type: 'user', text: suggestionText },
    ]);
    //Adds "Thinking ..." placeholder for the bot's response
    setTimeout(() => setChatHistory((history) => [...history, { role: "model", text: "Thinking..." }]), 600);
    setShowSuggestions(false);
  };

  return (
    <div className={`container ${showChatbot ? "show-chatbot" : ""}`}>
      <button onClick={() => setShowChatbot(prev => !prev)} id="chatbot-toggler">
       <span><ChatbotIconOpen /></span>
       <span><CloseIcon /></span>
      </button>

      <div className="chatbot-popup">
        {/* Chatbot Header */}
        <div className="chat-header">
          <div className="header-info">
          
          
          <ChatbotIconWhite />
          <p className="logo-text">AgentsBot</p>
          </div>
          {/* <img src={botIcon} alt=""/> */}
          <button onClick={() => setShowChatbot(prev => !prev)} className="arrow-down"><ChevronWhiteDown />
          </button>
             
        </div>

          {/* Chatbot Body */}
          <div className='chat-body'>
            <div className='message bot-message'>
            <ChatbotIcon />
            <p className="message-text">
                Hey there 👋 <br /> How can I help you today?
            </p>
            </div>

            {/* Render the chat history dynamically */}
            {chatHistory.map((chat,index) => (
              <ChatMessage key={index} chat={chat} />
            ))}
            
            {/* Render suggestions in chat history */}
            <div className='suggestions'>
              {showSuggestions && (
                <div className="message-text">
                  <Suggestions onSelect={handleSuggestionClick} />
                </div>
                 )}
            </div>
            

        </div>

          {/* Chatbot Footer */}
          <div className='chat-footer'>
          <ChatForm
  setChatHistory={(newChat) => {
    setChatHistory(newChat);
    setShowSuggestions(false); // hide suggestions when user sends a message
  }}
/>
          </div>        
    </div></div>
  )
}
export default App;