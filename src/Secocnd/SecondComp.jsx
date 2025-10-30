//create a react function
import React from "react";
import "./SecondComp.css"
import women from  "../assets/women.jpg"
export default function SecondComp() {
    return (
        <div className="second-container">
            <div className="profile-container">
                <img src={women} alt="womrns" className="imgprofile"/>
                <p>Jessica Park</p>
            </div>
            <h1 className="footer">"The first time I used SpeakTutor, I couldn't believe it wasn't a real person. It feels like it understands my motivation at a deep level."</h1>
        </div>
    );
}
