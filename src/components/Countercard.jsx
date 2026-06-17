import { useState } from "react";
import Router from "./Router";
function CounterCard() {
  const [count, setCount] = useState(0);
    return (
        <div className="container col-lg-5 card card-body">
            <h2>Counter Card</h2>
            <h1>{count}</h1>
            <div>
                <button onClick={() => setCount(count - 1)}>-</button>
                <button onClick={() => setCount(0)}>Reset</button>
                <button onClick={() => setCount(count + 1)}>+</button>
            </div>
        </div>
    );
}
export default CounterCard;