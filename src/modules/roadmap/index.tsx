import React, { useEffect, useState } from "react";
import { ImageWrapper, RoadmapWrapper } from "./styles";

export const RoadMapSection: React.FC = () => {
  const title1 = "ROADMAP";
  const title2 = "WHERE";
  const title3 = "DREAMS";
  const title4 = "COME";
  const title5 = "TRUE";
  const [anim, setAnim] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScroll = () => {
    const titleElem = document
      .getElementById("roadmap-title")
      ?.getBoundingClientRect().top;
    if (window.innerHeight >= Number(titleElem) && Number(titleElem) >= 0) {
      setAnim(t