import React, { useEffect, useState } from "react";
import { TeamMemberItem, TeamMembers, TeamTitle, TeamWrapper } from "./styles";
import { teams } from "./data";

export const TeamSection: React.FC = () => {
  const title1 =