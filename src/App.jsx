import React from "react";
import "./App.css";
import Form from "./components/Form"; // default import

class App extends React.Component {
  render() {
    return (
      <div className="App">
        <h1>Моя форма</h1>
        <Form />
      </div>
    );
  }
}

export default App;
