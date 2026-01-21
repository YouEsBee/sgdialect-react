import { Outlet } from "react-router-dom";
import NavBar from "./Navbar";
import ContributeButton from "./components/ContributeButton";
import { SettingsProvider } from "./settings/SettingsProvider";

export default function Layout() {
  return (
    <>
    <SettingsProvider>
      <ContributeButton/>
      <NavBar/>
      <Outlet/>
    </SettingsProvider>
    </>
  );
}