import React, { useEffect, useRef, useState } from "react";
import { TypeWrapper } from "./styles";

type Props = {
  texts: Array<string>;
} & React.HTMLAttributes<HTMLElement>;

export const TextTypingAnimation: React.FC<Props> = ({ texts, className }) => {
