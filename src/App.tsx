import { BrowserRouter, Route, Routes } from "react-router-dom";
import SushiStation from "./pages/SushiStation";
import { ThemeProvider } from "@/components/theme-provider";

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<SushiStation />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
