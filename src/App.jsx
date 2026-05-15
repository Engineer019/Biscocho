import { BrowserRouter } from "react-router-dom";
import Products from "./pages/Products";

export default function App() {
  return (
    <BrowserRouter>
      <div className="h-[100dvh] bg-[#EDBB99]">
        <Products />
      </div>
    </BrowserRouter>
  );
}