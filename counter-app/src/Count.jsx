import { useState } from "react";
import './App.css';
function Count({ name }) {
    const [count, setCount] = useState(0);

    function decrease() {
        if (count > 0) {
            setCount(count - 1);
        }
    }
    return (
        <div className="box">
            <h1>{name}</h1>
            <h2>Count: {count}</h2>
            <div className="button-container">
                <button onClick={() => setCount(count + 1)}>➕</button>
                <button onClick={decrease}>➖</button>
                <button onClick={() => setCount(0)}>🔄</button>
            </div>
        </div>
    )
}
export default Count;