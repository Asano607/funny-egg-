import React, { useEffect, useState } from "react";
import {
  HeaderLogo,
  HeaderMobileButton,
  HeaderNavWrapper,
  HeaderWrapper,
  MintButton as MintBtn,
  NavItem,
} from "./styles";
import { headerData } from "./data";
import { useNavigate } from "react-router-dom";
import { MintButton } from "../modules/mint";
import { useEthContext } from "../context/EthereumContext";
type HeaderProps = {
  onMenuOpen: () => void;
};

export const Header: React.FC<HeaderProps> = ({ onMenuOpen }) => {
  const { connect } = useEthContext();
  const navigate = useNavigate();
  const [header, setHeader] = useState(false);
  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListe