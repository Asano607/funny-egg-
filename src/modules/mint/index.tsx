import { NavMint } from "../../layouts/styles";
import { useEthContext } from "../../context/EthereumContext";
export const MintButton = () => {
  const { currentAcc } = useEthContext();

  return (
    <NavMi