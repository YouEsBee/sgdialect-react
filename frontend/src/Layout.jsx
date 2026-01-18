import { Outlet } from "react-router-dom";
import NavBar from "./Navbar";
import ContributeButton from "./components/ContributeButton";

export default function Layout() {
  return (
    <>
    <ContributeButton/>
    <NavBar/>
    <Outlet/>
    </>
  );
}