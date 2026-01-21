import {useState, useEffect} from "react";
import DictionaryService from "../services/dictionary.service.js";
import {Link} from "react-router-dom";
import { useSettings } from "../settings/SettingsUse.jsx";

export default function DictionaryPage() {
    const [words, setWords] = useState([]);
    const [currentWord, setCurrentWord] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [searchTitle, setSearchTitle] = useState("");
    const [searchBy, setSearchBy] = useState("en");
    const [placeholderTxt, setPlaceholderTxt] = useState("english meaning");
    const {dialect} = useSettings();

    // displays all words in dictionary
    useEffect(() => {
        retrieveWords();
    }, []);

    // searches every time input in search box changes
    useEffect(() => {
        findByTitle();
    }, [searchTitle, searchBy]);

    const onChangeSearchTitle = (e) => {
        setSearchTitle(e.target.value);
    };

    const retrieveWords = () => {
        DictionaryService.getAll()
            .then((res) => {
                setWords(res.data);
                console.log(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    };

    const refreshList = () => {
        retrieveWords();
        setCurrentWord(null);
        setCurrentIndex(-1);
    };

    const setActiveWord = (word, index) => {
        setCurrentWord(word);
        setCurrentIndex(index);
    };

    const removeAllWords = () => {
        DictionaryService.removeAll()
            .then((res) => {
                console.log(res.data);
                refreshList();
            })
            .catch((error) => {
                console.log(error);
            });
    };

    const findByTitle = () => {
        DictionaryService.findByTitle(searchTitle, searchBy)
            .then((res) => {
                setWords(res.data);
                setCurrentWord(null);
                setCurrentIndex(-1);
                console.log(res.data);
            })
            .catch((error) => {
                console.log(error);
            });
    }

    const selectCriterion = (e) => {
        const val = e.target.value;

        setSearchBy(val);

        const placeholders = {
            en: "english meaning",
            cn: "chinese meaning",
            title: "pronounciation (intonation required)",
        }

        setPlaceholderTxt(placeholders[val] || "english meaning");
    }

    const clearSearchBox = () => {
        setSearchTitle("");
    };

    const isSearchBoxEmpty = searchTitle.trim() === "";

    return (
        <>
        <div className="search-div">
            <i className="fa-solid fa-magnifying-glass search-label"></i>
            <input id="search-box" className="search-box" type="text" placeholder={"Search by " + placeholderTxt} value={searchTitle} onChange={onChangeSearchTitle}/>
            {!isSearchBoxEmpty && (
                <button id="close-btn" className="close-btn container-theme" onClick={clearSearchBox}>
                    <i className="fa-solid fa-xmark"></i>
                </button>
            )}
        </div>

        <div id="search-options-div" className="search-options-div">
            <button id="options-btn-en" className={searchBy === "en" ? "active-options-btn" : "options-btn"} value="en" onClick={selectCriterion}>EN</button>
            <button id="options-btn-cn" className={searchBy === "cn" ? "active-options-btn" : "options-btn"} value="cn" onClick={selectCriterion}>CN</button>
            <button id="options-btn-title" className={searchBy === "title" ? "active-options-btn" : "options-btn"} value="title" onClick={selectCriterion}>Pronounciation</button>
        </div>

        <div className="container-dict">
            {words
            .filter(word => word.dialect?.toLowerCase() === dialect?.toLowerCase())
            .map((word, index) => (
                <div className="container-phrase" key={index} onClick={() => setActiveWord(word, index)}>
                    <h2 className="dialect-phrase">{word.title}</h2>
                    <p className="translated-meaning">EN: {word.en}</p>
                    <p className="translated-meaning">中文: {word.cn}</p>
                </div>
            ))}
        </div>

        <button onClick={removeAllWords}>
            Remove All
        </button>

        </>
        
    );

};