// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )


// import React from "react";
import ReactDOM from "react-dom/client";

// import App from "./App";
// import { NavigationProvider } from "./providers/NavigationContext.jsx";
import { BootProvider } from "./boot/BootContext";
import AppProvider from "./providers/AppProvider";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(

  // <NavigationProvider>
    <AppProvider>
    <BootProvider>

    <App />

  </BootProvider>
  </AppProvider>
  // </NavigationProvider>
  

);