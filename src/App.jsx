import { Navigate, Route, Routes } from "react-router-dom";
import Pricing from "./Pages/Pricing";
import Home from "./Pages/Home";
import Product from "./Pages/Product";
import Login from "./Pages/Login";
import PageNotFound from "./Pages/PageNotFound";
import AppLayout from "./Pages/AppLayout";
import CityList from "./components/CityList";
import CountryList from "./components/CountryList";
import Country from "./components/Country";
import Form from "./components/Form";
import City from "./components/City";
import { useEffect, useState } from "react";
import { CityProvider } from "./context/cityContext";
import AuthProvider from "./components/AuthProvider";

function App() {
  return (
    <>
      <AuthProvider>
        <CityProvider>
          <Routes>
            <Route index element={<Home />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/product" element={<Product />} />
            <Route path="/app" element={<AppLayout />}>
              <Route index element={<Navigate to="cities" replace />} />
              <Route path="/app/cities" element={<CityList />} />
              <Route path="cities/:id" element={<City />} />
              <Route path="countries/:id" element={<Country />} />
              <Route path="countries" element={<CountryList />} />
              <Route path="form" element={<Form />} />
            </Route>
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </CityProvider>
      </AuthProvider>
    </>
  );
}

export default App;
