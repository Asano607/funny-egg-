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
