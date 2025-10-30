import "./ListElements.css"
import person from "../assets/person.svg"
import robot from "../assets/robot.svg"
import gallery from  "../assets/gallery.svg"
function List({img,text}){
    return(
        <div className="list-container">
            <img src={img} alt={img}  className="img-list"/>
            <p className="list-text">{text}</p>
        </div>
    )
}

export default function ListElements(){
    return(
        <div className="subcard1-container">
            <p className="head">Create your own</p>
            <List img={person} text={"Tourist"}/>
            <List img={robot} text={"New Friend"}/>
            <List img={gallery} text={"Talking about the best place to grab dinner in San Francisco"}/>
            <button className="button-get">Start Chatting</button>
        </div>
    )
}