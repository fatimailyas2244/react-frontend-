import React from "react";
import { useEffect } from "react";

const Counter=({count,data})=> {
    useEffect(()=>{
        console.log("mounting phase")
    },[])
    useEffect(()=>{
        console.log("updating phase")
    },[count])
    
    return (
        <>
        <div>Counter</div>
        <h1>Counter value{count}</h1>
        <h1>Data value{data}</h1>
        </>
    );
}
export default Counter;