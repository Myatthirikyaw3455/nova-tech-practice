import {useState} from "react";

function Tabs(){
    const[activeTab, setActiveTab] = useState("Home");
    const tabContent = {
        Home: "Welcome to my home page!",
        About: "This is my about page!",
        Services: "These are my services.",
        Contact: "Contact Us for building modern website.",

    };
    return(
   <div className="tabs-container">
    <h2>My Website</h2>

    <div className="tab-buttons">
      <button className="tab-button" onClick={()=> setActiveTab("Home")}>
      Home
      </button>
      <button className="tab-button" onClick={()=> setActiveTab("About")}>
      About
      </button>
      <button className="tab-button" onClick={()=> setActiveTab("Services")}>
      Services
      </button>
     <button className="tab-button" onClick={()=> setActiveTab("Contact")}>
      Contact
      </button>
    </div>
  <div className="tab-content">
    <p>{tabContent[activeTab]}</p>
  </div>
   </div>
     
    );
}

export default Tabs;

