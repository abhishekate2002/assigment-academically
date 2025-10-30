import { useState } from "react";
import "./App.css";

import CardsHolder from "./CardHolder/CardsHolder.jsx";
import SecondComp from "./Secocnd/SecondComp.jsx";
// F4F4F4
// 2353FF
// 2353FE

export default function App() {

  return (
    <div className="app" >
      <CardsHolder/>
      <div className="bott">
        <SecondComp/>
      </div>
    </div>
  );
}
