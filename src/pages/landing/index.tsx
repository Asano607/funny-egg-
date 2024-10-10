import React, { useState, useEffect } from "react";
import {
  LandingPageWrapper,
  CountBtn,
  MintContainer,
  MintContent,
  MintForm,
  MintFrom,
  MintInput,
  SwitchBtn,
  CommingSoonWrapper,
  Animbar,
} from "./styles";

import { AppLayout } from "../../layouts/AppLayout";
import {
  ContactSection,
  GitBookSection,
  RoadMapSection,
  TeamSection,
  TextTypingAnimation,
} from "../../modules";

import { GitbookButton } from "../../modules/gitbook/styles";
import { useEthContext } from "../../context/EthereumContext";
import { Contract } from "ethers";
import {
  EggHub_Abi,
  EggHub_Address,
  USDC_Abi,
  USDC_Address,
  USDT_Abi,
  USDT_Address,
} from "../../contract/contract";

import { toast } from "react-toastify";

import ReactLoading from "react-loading