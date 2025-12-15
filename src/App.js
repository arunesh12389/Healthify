import React from "react";
import './App.css';
import Content from "./component/Content";
import Navbar from "./component/navbar";
import Section1 from "./component/section1";
import Section2 from "./component/section2";
import Footer from "./component/Footer";
import Contact from "./component/Contact";

import './style/main.css'

   const App = () => {
    return (
      <div className="leading-normal tracking-normal App">
      <div className ="">
        <Navbar/> 
        <Content/>
        <Section1/>
        <Section2/>
        <Contact/>
        <Footer/>

      </div>
      </div>
    
    );

  
}
export default App;