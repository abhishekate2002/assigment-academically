import "./ImageCard.css";
import image from "../assets/iphone16pro.svg"


export default function ImageCard(){
    return(
        <div className="subcard1-container">
            <img src={image} alt="phone" className="phone-image"/>
        </div>
    )
}