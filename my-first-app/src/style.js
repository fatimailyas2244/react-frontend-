// import React from "react";
import styled from 'styled-components';
import Button from 'styled-components'
function Style(){
    const Button=styled.button
    `
        background-color: orange;    
        font-size:20px;
        color:blue;
        backgroundColor:blue;
        margin: 20px;
        padding: 5px;
        border-radius: 10px;
    `
    // style.js
const Paragraph = styled.p`
  font-size: 16px;
  color:orange;
  line-height: 1.6;
  margin-bottom: 20px;
  background-color: black;
`;

return(
    <div>
    <Button>submit</Button>
        <Paragraph>
      This is a styled paragraph using styled-components in React.
    </Paragraph>
    </div>
 );
}
export default Style;
