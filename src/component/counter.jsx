import { useState } from "react"



const Counter = () => {
    const[count , setcount] = useState(0);
     const textColor = count > 0 ? "green" : count < 0 ? "red" : "black";


    return (
        <div style={{ textAlign:"center" , marginTop:"40px"}}>
            <h1>counter app</h1>
            <p
            style={{
                fontSize:"50px",
                fontWeight: "bold",
                color:textColor,

            }}
            >{count}</p>

            <button onClick={()=> setcount(count + 1)}>+</button>
            <button onClick={()=> setcount(count - 1)} disabled={count === 0}>-</button>
            <button onClick={() => setcount(0)}>Reset</button>
        </div>
    )
}

export default Counter