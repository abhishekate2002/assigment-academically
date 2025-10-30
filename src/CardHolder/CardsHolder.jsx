import CardComponent from "../CardComponent/CardComponent.jsx";
import ImageCard from "../ImageCard/ImageCard.jsx";
import ListElements from "../listelements/ListElements.jsx";
import Card1 from "../subcomponents/Card1/Card1.jsx";
import SubCard1 from "../subcomponents/Card1/SubCard1/SubCard1.jsx";
const data = {
  card1: {
    head: "Stay motivated and reach your goals",
    subtitle:
      "Speak Tutor keeps you motivated and accountable to achieve your goals. Learning a language is better with someone by your side.",
  },

  card2: {
    head: "Talk about anything, anytime, anywhere",
    subtitle:
      "Speak Tutor is your on-the-go conversational patner, Practice speaking on any topic, anytime, no matter how niche.",
  },
  card3: {
    head: "Build a realtionship with your tutor",
    subtitle:
      "Speak Tutor designs a personalized curriculum as unique as you are by getting to know on a suprisingly deep level.",
  },
};
export default function CardsHolder() {
  return (
    <div className="holder">
      <CardComponent
        head={data.card1.head}
        subtitle={data.card1.subtitle}
        subcomponent={<Card1 subcomponent={<SubCard1/>}/>}
        className="one"
      ></CardComponent>
      <CardComponent
        head={data.card2.head}
        subtitle={data.card2.subtitle}
        subcomponent={<Card1 subcomponent={<ListElements/>} />}
        className="two"
      ></CardComponent>
      <CardComponent
        head={data.card3.head}
        subtitle={data.card3.subtitle}
        subcomponent={<ImageCard/>}
        className="three"
      ></CardComponent>
    </div>
  );
}
