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
  background-color: #fff;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100vw;
  height: 100vh;
  img.polygon {
    width: 250px;
    margin-top: 20px;
    position: