import {useState, useEffect} from "react";
import DictionaryService from "../services/dictionary.service.js";
import {Link} from "react-router-dom";

export default function DictionaryPage() {
    const [words, setWords] = useState([]);
    const [currentWord, setCurrentWord] = useState(null);
    const [currentIndex, setCurrentIndex] = useState(-1);
    const [searchTitle, setSearchTitle] = useState("");

    useEffect(() => {
        retrieveWords();
    }, []);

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
        DictionaryService.findByTitle(searchTitle)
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

    return (
        <>
        <div className="search-div">
            <input className="search-box" type="text" placeholder="Search by pronounciation" value={searchTitle} onChange={onChangeSearchTitle}/>
            <button onClick={findByTitle}>Search</button>
        </div>

        <div className="container-dict">
            {words.map((word, index) => (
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

    // let dialect = "Hokkien";

    // return (
    //     <>
    //     <h1>{dialect} Dictionary</h1>
        
    //     <div className="container-dict">
    //         <div className="container-phrase">
    //             <h2 className="dialect-phrase">Lì Hò</h2>
    //             <p className="translated-meaning">EN: Hello</p>
    //             <p className="translated-meaning">中文: 你好</p>
    //         </div>
    //         <div className="container-phrase">
    //             <h2 className="dialect-phrase">Gám Xiǎ</h2>
    //             <p className="translated-meaning">EN: Thanks</p>
    //             <p className="translated-meaning">中文: 感谢/谢谢</p>
    //         </div>
    //         <div className="container-phrase">
    //             <h2 className="dialect-phrase">Kèh Kyǐ</h2>
    //             <p className="translated-meaning">EN: Polite</p>
    //             <p className="translated-meaning">中文: 客气</p>
    //         </div>
    //         <div className="container-phrase">
    //             <h2 className="dialect-phrase">Huā Hì</h2>
    //             <p className="translated-meaning">EN: Happy</p>
    //             <p className="translated-meaning">中文: 开心</p>
    //         </div>
    //         <div className="container-phrase">
    //             <h2 className="dialect-phrase">Sīn Tèh</h2>
    //             <p className="translated-meaning">EN: Body</p>
    //             <p className="translated-meaning">中文: 身体</p>
    //         </div>
    //         <div className="container-phrase">
    //             <h2 className="dialect-phrase">Tīn Syǐ</h2>
    //             <p className="translated-meaning">EN: Weather</p>
    //             <p className="translated-meaning">中文: 天气</p>
    //         </div>
    //     </div>
        
    //     </>
    // );
};