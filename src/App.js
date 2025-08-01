import React from "react";
import { ThemeProvider, CssBaseline, Container } from "@mui/material";
import { BrowserRouter } from "react-router-dom";
import theme from "./theme/theme";
import AppRouter from "./routes/AppRouter";
import Header from "./components/Header";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Header />
        <Container maxWidth="lg" sx={{ mt: 3 }}>
          <AppRouter />
        </Container>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
