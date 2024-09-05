import { createContext, useContext,Dispatch,SetStateAction  } from "react";
import Web3 from "web3";
interface IMenuContext {
  provider: any;
  setProvider: Dispatch<SetStateAction<any>>;
  ac