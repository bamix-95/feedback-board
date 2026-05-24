import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const RootLayout = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <Outlet />
  </div>
);

export default RootLayout;
