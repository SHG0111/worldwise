import { createContext, useEffect, useReducer } from "react";
const BASE_URL = "http://localhost:3000";

const CityContext = createContext();
const initialState = {
  isLoading: false,
  cities: [],
  currentCity: {},
};
const reducer = (state, action) => {
  {
    switch (action.type) {
      case "SET_LOADING":
        return { ...state, isLoading: action.payload };
      case "SET_CITIES":
        return { ...state, isLoading: false, cities: action.payload };
      case "SET_CURRENT_CITY":
        return { ...state, currentCity: [...state.cities, action.payload] };
      case "DELETE_CITY":
        return {
          ...state,
          cities: state.cities.filter((city) => city.id !== action.payload),
          currentCity: {},
        };
      case "GET_CITY":
        return { ...state, currentCity: action.payload };
      case "ADD_CITY":
        return {
          ...state,
          cities: [...state.cities, action.payload],
          currentCity: action.payload,
        };
      case "ERROR":
        return { ...state, isLoading: false, error: action.payload };
      default:
        return state;
    }
  }
};
function CityProvider({ children }) {
  const [{ isLoading, cities, currentCity, error }, dispatch] = useReducer(
    reducer,
    initialState,
  );

  useEffect(() => {
    const loadData = async () => {
      dispatch({ type: "SET_LOADING", payload: true });
      try {
        const response = await fetch(`${BASE_URL}/cities`);
        const data = await response.json();
        dispatch({ type: "SET_CITIES", payload: data });
      } catch {
        alert("error while loading data...");
      } finally {
        dispatch({ type: "SET_LOADING", payload: false });
      }
    };
    loadData();
  }, []);
  async function getCity(id) {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const response = await fetch(`${BASE_URL}/cities/${id}`);
      const data = await response.json();
      dispatch({ type: "GET_CITY", payload: data });
    } catch {
      alert("error while loading city data...");
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }
  async function addCity(newCity) {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      // Check if city already exists (case-insensitive)
      const cityExists = cities.some(
        (city) => Number(city.id) === Number(newCity.id),
      );

      if (cityExists) {
        alert(`${newCity.cityName} is already in your list!`);
        dispatch({ type: "SET_LOADING", payload: false });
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
      dispatch({ type: "ADD_CITY", payload: data });
    } catch {
      alert("error while adding city...");
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }

  async function deleteCity(id) {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const response = await fetch(`${BASE_URL}/cities/${id}`, {
        method: "DELETE",
      });
      if (!response.ok)
        throw new Error(`HTTP ${response.status}: Failed to delete city`);
      dispatch({ type: "DELETE_CITY", payload: id });
    } catch (error) {
      dispatch({ type: "ERROR", payload: error.message });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  }
  return (
    <CityContext.Provider
      value={{
        isLoading,
        cities,
        currentCity,
        error,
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
