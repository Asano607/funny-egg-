import { styled } from "styled-components";

export const TeamWrapper = styled.div`
  background-color: #fbf2ff;
  padding: 40px 0;
  & > * {
    width: 90%;
    margin: auto;
  }
`;

export const TeamTitle = styled.div`
  text-align: center;
  font-size: 54px;
  font-weight: 900;
  color: #8459ff;
  margin-bottom: 70px;
  &.anim {
    b {
      animation: anim 2s ease-in-out;
    }
  }
  b {
    display: inline-block;
  }
  @media screen and (max-width: 690px) {
    font-size: 30px;
    margin-bottom: 20px;
  }
  @keyframes anim {
    0% {
      transform: rotate(70deg) scale(0);
    }
    50% {
      transform: rotate(-10deg) scale(1);
    }
    75% {
      transform: rotate(10deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }
`;

export const TeamMembers = styled.div`
  display: flex;
  align-items: flex-start;
  margin-top: 70px;
  justify-content: space-between;
  @media screen and (max-width: 1320px) {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    grid-gap: 30px;
  }
  @media screen 