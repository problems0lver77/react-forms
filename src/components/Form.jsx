import React from "react";

export default class Form extends React.Component {

  state = {
    firstName: '',
    email: '',
    message: '',
    select: '',
    sub: false,
    gender: 'male'
  }

  handleChange = (event) => {
    this.setState({[event.target.name] : event.target.value})
  }

  handleCheckBoxChange = (event) => {
    this.setState({[event.target.name] : event.target.checked})
  }

  validateName = () => {
    if (this.state.firstName.length < 5) {
      alert('Name is too short');
    }
  }


  render() {

    const {firstName, email, message, select, sub, gender} = this.state

    return (
      <div>
        <input 
        type="text" 
        name="firstName" 
        placeholder="Введите текст" 
        value={firstName} 
        onChange={this.handleChange}
        onBlur={this.validateName}
        />

        <input 
        type="email" 
        name="email" 
        placeholder="Введите текст" 
        value={email} 
        onChange={this.handleChange}
        />

        <br/>
        <textarea name="message" value={message} onChange={this.handleChange}/>
        <br/>
        <select name="select" value={select} onChange={this.handleChange}>
          <option value="1">1</option>
          <option value="2">2</option>
        </select>
        <br/>
        <label>
          <input type="checkbox" name="sub" id="sub" checked={sub} onChange={this.handleCheckBoxChange}/> Subscription
        </label>

        <br/>

        <input type="radio" name="gender" value="male" onChange={this.handleChange}/> Male
        <input type="radio" name="gender" value="female" onChange={this.handleChange}/> Female
        


      </div>
    );
  }
}
