import React, { Component } from 'react';
import './App.css';
class App extends Component {
  constructor(){
    super();
    this.state = {data: {
      name: "MAJETY N V GNANA ANUSHKA",
      role: "Student in kl university",
      bio: "Software Arichitect & Minimalist.Exploring the intersection of performance and design",
      status: [{label:"POSTS",value: "84"},
        {label:"FOLLOWERS",value:"2.5k"},
        {label:"FOLLOWING",value:"19"}]
    }};
    }
  render() {
    const  {data} = this.state;
    const BASEURL = import.meta.env.BASE_URL;
    return (
      
      <div className="app">
        <div className="profile">
          <img src={BASEURL+"profile.jpg"} alt=''/>
          <div className="info">
           <legend className="name">{data.name}</legend>
            <legend className="role">{data.role}</legend>
             <legend className="bio">{data.bio}</legend>
              <button className="Follow">Follow</button>
              <button className="Message">Message</button>
            
          </div>
        </div>
        <div className="status">
         { data.status.map((d)=>(
<div className="info">
<legend className="value">{d.value}</legend>
<legend className="label">{d.label.toUpperCase()}</legend>
</div>
          ))}
        </div>
      </div>
    );
  }
}

export default App;
