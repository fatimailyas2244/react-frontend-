// import React from "react";

// function Car(props){
//     props={
//         name:"honda",
//         color:"blue",
//         model:"2025",
//     }
//     return(
//         <>
//         <h1>I am a {props.name}</h1>
//         <h2>I am a {props.color}</h2>
//         <h3>I am a {props.model}</h3>
//         </>
//     );
// }
// export default Car;

// import React from "react";

// function Car(){
//     const shoot = () => {
//         alert("welcome to the react app");
//     }
//     const start=() => {
//         alert("start your output");
//     }

//     return (
//         <>
//         <button onClick={shoot}>Take the shoot!</button>
//         <button onClick={start}>Take the shoot!</button>
//         </>
//     );
// }
// export default Car;

// import React from "react";

// function football() {
//   const shoot = (a) => {
//     alert(a);
//   }

//   return (
//     <button onClick={() => shoot("Goal!")}>Take the shot!</button>
//   );
// }
// export default football;

// import React from "react";

// function MadeGood (props){
//     const isGood = props.isGood;
//     if (isGood) {
//         return <MadeGood/>;
//     }

// };
// Function ('MissedGood');{
//     <>
// <h1>Made!</h1>
// <h2>Missed!</h2>
// </>
// };
// export default  MadeGood;

// import React from "react";

// function opt (){
//     Marks=50
// return(
//     <>
//     {Marks<50 ? <40/>:<50 />}
//     </>
// )
// }
// export default opt;

// import React, { useState } from "react";
// function Counter() {
// const [count, setCount] = useState(0);
// return (
//     <div>
//         <h2>Count: {count}</h2>
//         <button onClick={() => setCount(count + 1)}>Increment</button>
//         <button onClick={() => setCount(count-1)}>Decrement </button>
//         <button onClick={() => setCount(0)}>Reset</button>
//     </div>
// );
// };
// export default Counter;

// import React, { useState } from "react";
// function ToggleMessage() {
//     const [show, setShow] = useState(true);
//     return (
//         <div>
// <button onClick={() => setShow(!show)}>
// {show ? "Hide" :  "Show"} Message
// </button>
// {show && <p>Hello , I am visible now!</p>}
//         </div>
//     );
// }
// export default ToggleMessage;
// import React, { useState } from 'react';

// function LikeButton() {
//   const [likes, setLikes] = useState(0);

//   const handleClick = () => {
//     setLikes(likes + 1);
//   };

//   return (
//     <div>
//       <button onClick={handleClick}>
//         Like
//       </button>
//       <span style={{ marginLeft: '10px', fontSize: '18px' }}>
//         {likes}
//       </span>
//     </div>
//   );
// }

// export default LikeButton;
