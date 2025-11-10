// import React from "react";
// function MyStyle(){
//     return(
//         <h1 style={{color:"blue"}}> Hello React</h1>
//     );
// }
// export default MyStyle;

// import React from "react";
// import "./my style.css";
// function MyStyle(props) {
//     const buttonStyle = {
//         color : "blue",
//         backgroundColor : "red",
//         fontSize : "30px",
//         margin : "20px",
//         padding : "20px",
//     }
//     return(
//         <h1 style={buttonStyle}>MY REACT APP</h1>
//     );
// }
// export default MyStyle;

import React from "react";
// import './my style.css';

    const AboutUs = () => {



        return(
        <div className="about-container">
            <h1 className="about-heading">About Us Page</h1>
            <p className="about-paragraph">A computer is a machine that can be programmed to automatically carry out sequences of arithmetic or logical operations (computation). Modern digital electronic computers can perform generic sets of operations known as programs, which enable computers to perform a wide range of tasks.</p>
            <button className="about-button">Click Me</button>
        </div>
        );
    }
export default AboutUs;
