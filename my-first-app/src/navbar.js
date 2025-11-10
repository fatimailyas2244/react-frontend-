import React from "react";
function NAV(){
    
        const student={
            name : 'Mehreen',
            age : '25',
            class: 'BSCS',            
        }
        
        const mystyles={
            color: "blue",
            fontSize: "20px",
            backgroundColor: "light brown",
        };
            const x =10;
            let y ="Apple";
            if(x < 20)  {
                y = "Banana";
            }

            return(
            <>
            <h1>HELLO FATIMA</h1>
            <h1>{student.name}</h1>
            <h1>{student.age}</h1>
            <h1>{student.class}</h1>
         <h1 style={mystyles}>MY  car</h1>
         <h1>Banana</h1>
         
         <ul>
            <li>Home</li>
            <li>Services</li>
 <ol>
            <li> Java Script</li>
             <li>Graphic Designer</li>
            <li > Artificial Inteligence</li>
            <li>Office Menagement</li>
 </ol>
             <li>About Us  </li>
             <li>Contact Us</li>
         </ul>
        </>
            )
        }
        export default NAV;

