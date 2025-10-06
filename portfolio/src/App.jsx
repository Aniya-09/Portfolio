import React from "react";
import "./App.css";

function App(){
  return(
    <div className="App">
      <header className="title">
        <h1>Frontend Developer</h1>
      </header>
      <div className="About me">
        <section>
           <h2>About me</h2>
           <p>I am Ayesha Aniya frontend developer. I like coding and styling the app.</p>
        </section>
       
      </div>
      <div className="Projects">
        <h2>Projects</h2>
        <section id="Project-1">
          <p>1.weather app</p>
        </section>
        <section id="Project-2">
          <p>2.calculator</p>
        </section>
      </div>
      <div className="contact">
        <h2>Contact me</h2>
        <footer>
          <p>email id: <a href="aniya123@gmail.com">gmail id</a></p>
          <p>contact me at address:abcd</p>
        </footer>
      </div>
    </div>
  )
}
export default App;