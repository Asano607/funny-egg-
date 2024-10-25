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
    position: relative;
    z-index: 1;
  }
`;

export const WelcomeTitleWrapper = styled.div`
  position: relative;
  z-index: 0;
  width: 100%;
  max-width: 670px;
  height: fit-content;
  display: flex;
  align-items: center;
  overflow: hidden;
  h1 {
    color: #00000000