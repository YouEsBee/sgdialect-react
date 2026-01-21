import {Link} from 'react-router-dom';
import { useSettings } from './settings/SettingsUse';

export default function NavBar() {

    // deconstruction
    // dialect and lang variables are global settings
    const {dialect, lang, setSettings} = useSettings();

    const BASE_URL = import.meta.env.BASE_URL;

    // Change language when button is clicked
    function ChangeLang() {
        // if lang is EN change to CN otherwise change to EN
        setSettings(prevSettings => ({
            ...prevSettings,
            lang: prevSettings.lang === "EN" ? "中" : "EN",
        }));
    };

    // Open dropdown by changing display css property to block
    function OpenDropdown(e) {
        e.preventDefault();

        const dropdown = document.getElementById("dropdown-dialect-show");
        dropdown.style.display = "block";
    };

    // Change dialect when dialect button is clicked
    // Close dropdown by changing display css property to none
    function ChangeDialect(e,newDialect) {
        e.preventDefault();

        setSettings(prevSettings => ({
            ...prevSettings,
            dialect: newDialect,
        }));

        const dropdown = document.getElementById("dropdown-dialect-show");
        dropdown.style.display = "none";
    };

    return (
        <nav>
            <ul className="navbar">
                <li className="nav-logo">
                    <Link to="/" className="nav-logo-link"><img src={BASE_URL + "images/logo.png"} className="nav-img-logo"/></Link>
                </li>
                <div className="container-nav-pages container-theme">
                    <li className="nav-pages">
                        <Link to="/" className="nav-pages-link text-theme">Home</Link>
                        <Link to="/dictionary" className="nav-pages-link text-theme">Dictionary</Link>
                        <Link to="/about" className="nav-pages-link text-theme">About</Link>
                    </li>
                </div>
                <ul className="nav-lang">
                    <li className="dropdown">
                        <a href="#" onClick={(e) => OpenDropdown(e)} className="nav-lang-toggle btn-dropdown container-theme text-theme">{dialect}</a>
                        <div className="dropdown-dialect" id="dropdown-dialect-show">
                            <a onClick={(e) => ChangeDialect(e,"Hokkien")}>Hokkien</a>
                            <a onClick={(e) => ChangeDialect(e,"Teochew")}>Teochew</a>
                            <a onClick={(e) => ChangeDialect(e,"Cantonese")}>Cantonese</a>
                            <a onClick={(e) => ChangeDialect(e,"Hakka")}>Hakka</a>
                        </div>
                    </li>
                    <button onClick={ChangeLang} className="nav-lang-toggle container-theme text-theme">{lang}</button>
                    <Link to="/login" className="nav-lang-toggle container-theme text-theme">
                        <picture>
                            <source srcSet={BASE_URL + "images/profile_dark.png"} media="(prefers-color-scheme: dark)"/>
                            <img src={BASE_URL + "images/profile_light.png"} alt="profile_icon" className="profile-img"/>
                        </picture>
                    </Link>
                </ul>
            </ul>
        </nav>
    )
}