import { NavLink } from "react-router-dom";

function Home() {
  return (
    <>
      <h1>worldwise home page</h1>
      <NavLink to="/pricing">Pricing</NavLink>
    </>
  );
}

export default Home;
