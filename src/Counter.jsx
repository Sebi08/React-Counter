import {useState} from "react";
import "./Counter.css";

function Counter () {
    const [count, setCount] = useState(0);

    return (
    <div className="counter">
        <h2>Counter</h2>
        <p className="count">{count}</p>

        <div className="buttons">
            <button onClick={() => setCount(count - 1)}>Count Down</button>
            <button onClick={() => setCount(count + 1)}>Count Up</button>
        </div>
    </div>
    );
}

export default Counter;