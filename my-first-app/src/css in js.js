import styled from "styled-components";

// const MyDreame = styled.h1`
// padding: 10px 20px;
// background-Color: #3fa5a5ff;
// color: white;

// `;
// const Heading= styled.h1`
//   padding: 10px 20px;
//   border: none;
//   border-radius: 4px;
//   background-color: ${props => props.btntype === 'primary' ? '#007bff' : '#6c757d'};
//   color: white;
//   cursor: pointer;
// `;
// function New() {
//     return(
//         <>
//         {/* <MyDreame>Welcome!</MyDreame> */}
//         <Heading> HELLO!</Heading>
//         </>
//     );
// }
// export default New;

// const Button = styled.button`
//   padding: 10px 20px;
//   border: none;
//   border-radius: 4px;
//   color: white;
//   cursor: pointer;
//   margin: 10px;
// `;

// const PrimaryButton = styled(Button)`
//   background-color: #007bff;
// `;
// const SuccessButton = styled(Button)`
//   background-color: #28a745;
// `;

// function App() {
//   return (
//     <div>
//       <PrimaryButton>Primary</PrimaryButton>
//       <SuccessButton>Success</SuccessButton>
//     </div>
//   );
// }
const Button = styled.button`
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  background-color: ${props => props.btntype === 'Submit' ? 'green' : 'red'};
  color: white;
  cursor: pointer;
`;

function App() {
  return (
    <div>
      <Button btntype="Submit">Submit</Button>
      <br />
      <br />
      <Button>Reset</Button>
    </div>
  );
}


export default App;


