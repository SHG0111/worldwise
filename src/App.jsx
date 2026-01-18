import { BrowserRouter, Route, Routes } from "react-router-dom";
import Pricing from "./Pages/Pricing";
import Home from "./Pages/Home";
import Product from "./Pages/Product";
import PageNotFound from "./Pages/PageNotFound";
import PageNav from "./components/PageNav";

function App() {
  return (
    <>
      <h1>Worldwise</h1>
      <PageNav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/product" element={<Product />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </>
  );
}

export default App;
