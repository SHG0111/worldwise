import { createContext, useEffect, useState } from "react";
const BASE_URL = "http://localhost:3000";

const CityContext = createContext();
function CityProvider({ children }) {
  const [isLoading, setIsLoading] = useState(false);
  const [cities, setCities] = useState([]);
  const [currentCity, setCurrentCity] = useState({});

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`${BASE_URL}/cities`);
        const data = await response.json();
        setCities(data);
      } catch {
        alert("error while loading data...");
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);
  async function getCity(id) {
    try {
      setIsLoading(true);
      const response = await fetch(`${BASE_URL}/cities/${id}`);
      const data = await response.json();
      setCurrentCity(data);
    } catch {
      alert("error while loading city data...");
    } finally {
      setIsLoading(false);
    }
  }
  async function addCity(newCity) {
    try {
      setIsLoading(true);

      // Check if city already exists (case-insensitive)
      const cityExists = cities.some(
        (city) =>
          city.cityName.toLowerCase() === newCity.cityName.toLowerCase(),
      );

      if (cityExists) {
        alert(`${newCity.cityName} is already in your list!`);
        setIsLoading(false);
        return;
      }

      const response = await fetch(`${BASE_URL}/cities`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newCity),
      });
      const data = await response.json();
      setCities((cities) => [...cities, data]);
    } catch {
      alert("error while adding city...");
    } finally {
      setIsLoading(false);
    }
  }

  async function deleteCity(id) {
    try {
      setIsLoading(true);
      const response = await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });
      if (!response.ok)
        throw new Error(`HTTP ${response.status}: Failed to delete city`);
      setCities((cities) => cities.filter((city) => city.id !== id));
    } catch (error) {
      console.error("Delete error:", error);
      alert("error while deleting city: " + error.message);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <CityContext.Provider
      value={{
        isLoading,
        cities,
        setCities,
        currentCity,
        setCurrentCity,
        getCity,
        addCity,
        deleteCity,
      }}
    >
      {children}
    </CityContext.Provider>
  );
}
export { CityProvider, CityContext };
