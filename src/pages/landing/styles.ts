import styled from "styled-components";

export const LandingPageWrapper = styled.div`
  padding-top: 200px;
  display: flex;
  flex-direction: column;
  align-items: center;

  background: url("/assets/images/Eggcellent.png") no-repeat;
  background-size: cover;
  background-position: top center;
  min-height: 100vh;
  h1 {
    text-align: center;
    color: #240d13;
    b {
      font-family: "Anton", sans-serif !important;
      display: inline-block;
    }
    p {
      position: relative;
      font-weight: bo