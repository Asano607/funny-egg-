import React, { useEffect, useRef, useState } from "react";
import { TypeWrapper } from "./styles";

type Props = {
  texts: Array<string>;
} & React.HTMLAttributes<HTMLElement>;

export const TextTypingAnimation: React.FC<Props> = ({ texts, className }) => {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDelete, setIsDelete] = useState(false);

  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const displayedTextRef = useRef("");

  useEffect(