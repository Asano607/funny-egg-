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
import { useEthContext } from "../../context/Ether