import { useState } from "react";
import Counter from "./counter";
function App1(){
    const [count,setCount] = useState(0);
    const [data,setData] = useState(0);
    const [display,setDisplay] =useState(true)

    return (
        <div className="app1">
            {
                display? <Counter count={count} data={data}></Counter>:null
            } 
            <button onClick={()=>setCount(count+1)}>Counter</button>
            <button onClick={()=>setData(data+1)}>Data</button>
            </div>
    );
}
export default App1;