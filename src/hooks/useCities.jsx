import { useContext } from "react";
import { CityContext } from "../context/cityContext";

function useCities() {
  const context = useContext(CityContext);
  return context === undefined
    ? console.error("useCities must be used within a CityProvider")
    : context;
}

export default useCities;
