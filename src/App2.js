import React from "react"
import { useState } from "react"
function App2(){
const [cnt,setCnt]=useState(0);
function clickme(){
    setCnt(cnt+1);
}
    return(
        <div className="button">
        <h1>{cnt}</h1>
        <button onClick={clickme}>+</button>
        <button onClick={() => setCnt(cnt - 1)}> - </button>
        </div>
    )
}

export default App2;