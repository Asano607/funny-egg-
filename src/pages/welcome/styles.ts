import styled, { keyframes } from "styled-components";

const anim = keyframes`
  0% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(15px);
  }
  100% {
    transform: translateY(0px);
  }
`;

export const WelcomePageWrapper = styled.div`
