import "./App.css";
import { useState } from "react";

function App() {
  const [greetingMessage, setGreetingMessage] = useState("Hello, World!");
  const [newGreetingMessage, setNewGreetingMessage] = useState("");

  function handleUpdateText() {
    setGreetingMessage(newGreetingMessage);
  }
  return (
    <div className="App">
      <div className="greeting-container">{greetingMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input  id="greeting-message" 
                type="text" 
                value={newGreetingMessage}
                onChange={(e) => setNewGreetingMessage(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={handleUpdateText}>Update text</button>
      </div>
    </div>
  );
}

export default App;
