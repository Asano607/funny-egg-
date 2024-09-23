import React, { useEffect, useState } from "react";

import {
  GitbookButton,
  GitbookButtonGroup,
  GitbookContent,
  GitbookDescription,
  GitbookImg,
  GitbookWrapper,
} from "./styles";

export const GitBookSection: React.FC = () => {
  const title1 = "EGGCELENT";
  const title2 = "PROJECT";
  const title3 = "NET";
  const title4 = "COLLECTION";
  const [anim, setAnim] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEve