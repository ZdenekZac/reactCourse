import styled, { keyframes } from "styled-components";

const rotate = keyframes`
  to{
    transform: rotate(1turn);
  }
`;

const Spinner = styled.div`
  margin: 4.8rem;
  width: 6.4rem;
  aspect-ratio: 1;
  border-radius: 50%;
  background:
    radial-gradient(farthest-side, var(--color-amber-600) 94%, #0000) top/10px
      10px no-repeat,
    conic-gradient(#0000 30%, var(--color-amber-600));
  -webkit-mask: radial-gradient(
    farthest-side,
    #ea830600 calc(100% - 10px),
    #413a3a 0
  );
  animation: ${rotate} 1.5s infinite linear;
`;

// const StyledSpinner = styled.p`
//   color: red;
// `;

// function Spinner() {
//   return <StyledSpinner>LOADING...</StyledSpinner>;
// }

export default Spinner;
