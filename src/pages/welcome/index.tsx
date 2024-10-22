import React, { useEffect, useState } from "react";
import {
  ChickImgWrapper,
  RectImgWrapper,
  WelcomeButtonWrapper,
  WelcomePageWrapper,
  WelcomeTitleWrapper,
} from "./styles";
import { useNavigate } from "react-router-dom";

const WelcomeText: React.FC = () => (
  <WelcomeTitleWrapper>
    <video
      autoPlay
      playsInline
      muted
      loop
      preload=""
      poster="/_nuxt/img/rainbow-circle-black.25ba983.jpg"
    >
      <source src="/assets/rainbow.mp4" />
    </video>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <mask id="mask" x="0" y="0" width="100%" height="100%">
          <rect x="0" y="0" width="100%" height="100%" />
          <text y={60}>EGGCELENT NFT CLUB</text>
      