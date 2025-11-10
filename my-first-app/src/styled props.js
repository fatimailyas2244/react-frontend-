// src/Styled.js

import React from 'react';
import styled from 'styled-components';
// Styled Button component
const StyledButton = styled.button`
  background: ${props => (props.primary ? '#4caf50' : 'white')};
  color: ${props => (props.primary ? 'white' : '#a74a80ff')};
  border: 2px solid #613766ff;
  padding: 10px 20px;
  margin: 5px;
  cursor: pointer;
  border-radius: 4px;
  
`;

function Styled() {
  return (
    <div>
      <StyledButton primary>Primary</StyledButton>
      <StyledButton>Secondary</StyledButton>
    </div>
  );
}

export default Styled;

