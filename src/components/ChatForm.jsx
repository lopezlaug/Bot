import React, { useRef } from 'react'
import SendIcon from './SendIcon';


const ChatForm = ({setChatHistory}) => {
  const inputRef = useRef();

  function handleFormSubmit(e) {
        e.preventDefault();
        const userMessage = inputRef.current.value.trim();
        if (!userMessage) return;
        inputRef.current.value = "";

        //Update chat history with the user's message
        setChatHistory((history) => [...history, { role: "user", text: userMessage }]);

         //Adds "Thinking ..." placeholder for the bot's response
         setTimeout(() => setChatHistory((history) => [...history, { role: "model", text: "Thinking..." }]), 600);
    }

       

  return (
    
    <form action="#" className="chat-form" onSubmit={handleFormSubmit} >
    <input ref={inputRef} type="text" placeholder="Write a message..."
    className='message-input' required/>
    <button className="arrow-upward"  > <SendIcon />
  </button>
  </form>
  )
}

export default ChatForm
