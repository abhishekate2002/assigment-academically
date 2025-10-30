import { div } from "framer-motion/client";
import "./CardComponent.css"
export default function CardComponent({head,subtitle,subcomponent, className}){
    return(
        <div className={`card-holder ${className}`}>
            <div className="card-container">
                <div className="left-sub-container">
                    <h2 className="heading">{head}</h2>
                    <p className="subtitle">{subtitle}</p>
                </div>
                <div className="righ-sub-container">{subcomponent}</div>
            </div>
        </div>
    )
}