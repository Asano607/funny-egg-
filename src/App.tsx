import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Landing, Welcome } from "./pages";
import { EthereumContext } from "./context/EthereumContext";
import { ToastContainer, toa