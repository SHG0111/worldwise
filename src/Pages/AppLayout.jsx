import Sidebar from "../components/Sidebar";
import Map from "../components/Map";
import styles from "./AppLayout.module.css";
import { Outlet } from "react-router-dom";
import User from "../components/User";
import ProtectedRoute from "./ProtectedRoute";

function AppLayout() {
  return (
    <ProtectedRoute>
      <div className={styles.app}>
        <Sidebar>
          <Outlet />
        </Sidebar>
        <Map />
        <User />
      </div>
    </ProtectedRoute>
  );
}

export default AppLayout;
