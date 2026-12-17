
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "styled-components";

// #app - Main application
import App from "./App";

// #styles - Global application styles
import { GlobalStyle } from "./styles/GlobalStyle";
import { theme } from "./styles/theme";

// #root - Get HTML root element
const rootElement = document.getElementById("root");

// #render - Mount React application
ReactDOM.createRoot(rootElement!).render(
    <React.StrictMode>

        {/* #router - Enables page navigation */}
        <BrowserRouter basename={import.meta.env.BASE_URL}>

            {/* #theme - Provides design tokens to styled-components */}
            <ThemeProvider theme={theme}>

                {/* #global - Applies global CSS */}
                <GlobalStyle />

                {/* #app - Renders application routes */}
                <App />

            </ThemeProvider>

        </BrowserRouter>

    </React.StrictMode>
);
