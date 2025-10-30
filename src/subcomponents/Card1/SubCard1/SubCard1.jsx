import "./SubCard1.css"
import profile from "../../../assets/profile.webp" ;
import heart from "../../../assets/heart.svg"
import list from "../../../assets/list.svg"
function Box({img , text, classname}){
return(
    <div className={`box-container ${classname}`}>
        <img src={img} alt={img} className={`box-${img}`}  style={{height:"40px", width:"40px"}}/>
        <h4 className="box-text">{text}</h4>
    </div>
)
}
const texts = [
    "You are intrested in travelling, and exploring new cultures.",

    "We've created unique lessons and conversations based on those goals."
]
export default function SubCard1(){
    return(
        <div className="subcard1-container">
            
                <div className="img-holder">
                    <img src={profile} alt="profile" className="profile-img" />

                </div>
                <div className="box-cards">
                <Box img={heart} text={texts[0]} classname={"pink"}  />
                <Box img={list} text={texts[1]} classname={"blue"}/>
                
                </div>
                <button className="button-get">Get Started</button>
                
            
            
        </div>
    )
}