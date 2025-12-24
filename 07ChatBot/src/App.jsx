import { useState, useEffect, useRef } from 'react'
import botImg from "/Pic/bot.png";
import {Chatbot} from "supersimpledev";
import userImg from "/Pic/user.webp";
import './App.css'

function ChatInput({ chatMessages, setChatMessages }) {
  const [inputText, setInputText] = useState('')

  function saveInputText(event) {
    setInputText(event.target.value);
  }

  function sendMessage() {

    const newChatMessages = [
      ...chatMessages,
      {
        message: inputText,
        sender: 'user',
        key: crypto.randomUUID()
      }
    ];
    setChatMessages(newChatMessages);

    setInputText('')

    const response = Chatbot.getResponse(inputText);
    setChatMessages([
      ...newChatMessages,
      {
        message: response,
        sender: 'bot',
        key: crypto.randomUUID()
      }]);

  }
  function handleKeyDown(event) {
    if (event.key === 'Enter') {
      sendMessage();
    }
    else if (event.key === 'Escape') {
      setInputText('');
    }
  }


  return (
    <div className="chat-input-container">
      <input
        placeholder='Enter your message'
        size="50"
        onChange={saveInputText}
        onKeyDown={handleKeyDown}
        value={inputText}
        className="chat-input"
      />
      <button className="send-button" onClick={sendMessage}>Send</button>
    </div>
  )
}
  
function ChatMessage({ message, sender }) {
  return (
    <div className={sender === 'user' ? "chat-message-user" : "chat-message-bot"}>
      {sender === 'bot' && <img src={botImg} className="chat-message-profile" />}
      <div className="chat-message-text">{message}</div>
      {sender === 'user' && <img src={userImg} className="chat-message-profile" />}
    </div>
  )
}

function ChatMessages({ chatMessages }) {
  const chatMessagesRef = useRef(null);

  useEffect(() => {
    const containerElem = chatMessagesRef.current;
    if (containerElem) {
      containerElem.scrollTop = containerElem.scrollHeight
    }
  }, [chatMessages]);


  return (
    <div className="chat-messages-container"
      ref={chatMessagesRef}>
      {chatMessages.map((chatMessage) => {
        return (
          <ChatMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.key}
          />
        )
      })
      }
    </div>
    /*
Map method in js converts values of an array to new values.
*/
  )
}

function App() {
  const [chatMessages, setChatMessages] = useState([
    {
      message: "Gojo Saturo",
      sender: "user",
      key: "ID1"
    },
    {
      message: "yowai mo",
      sender: "bot",
      key: "ID2"
    },
    {
      message: "Ryoki tenkai",
      sender: "user",
      key: "ID3"
    },
    {
      message: "kit-kat",
      sender: "bot",
      key: "ID4"
    }
  ]);


  return (
    <div className="app-container">

      <ChatMessages
        chatMessages={chatMessages}
      />
      <ChatInput
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}
      />
    </div>

  )
}
export default App
