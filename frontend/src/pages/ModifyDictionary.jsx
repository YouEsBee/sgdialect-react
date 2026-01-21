import {useState} from "react";
import DictionaryService from "../services/dictionary.service.js";

export default function ModifyDictionary() {
    const [dialect, setDialect] = useState("hokkien");
    const [title, setTitle] = useState("");
    const [en, setEN] = useState("");
    const [cn, setCN] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const saveWord = () => {
        const data = {
            dialect, title, en, cn 
        };

        DictionaryService.create(data)
            .then((res) => {
                console.log(res.data);
                setSubmitted(true);
            })
            .catch((e) => {
                console.log(e);
            });
    };

    const newWord = () => {
        setDialect("hokkien");
        setTitle("");
        setEN("");
        setCN("");
        setSubmitted(false);
    };

    return (
        <>
        <div className="main">
            <h1>Add dialect word</h1>
            {submitted ? (
                <div>
                    <h4>
                        Successfully submitted a dialect word!
                    </h4>
                    <button onClick={newWord}>
                        Add Another Word
                    </button>
                </div>
            ) : (
                <div>
                    <div className="dialect-select">
                        <label>Dialect</label>
                        <select className="dialect-select-field" value={dialect} onChange={(e) => setDialect(e.target.value)}>
                            <option value="hokkien">Hokkien</option>
                            <option value="teochew">Teochew</option>
                            <option value="cantonese">Cantonese</option>
                            <option value="hakka">Hakka</option>
                        </select>
                    </div>

                    <div className="pronounciation">
                        <label>Pronounciation</label>
                        <input className="pronounciation-field" type="text" value={title} onChange={(e) => setTitle(e.target.value)}/>
                    </div>

                    <div className="english-meaning">
                        <label>Meaning in English</label>
                        <input className="english-meaning-field" type="text" value={en} onChange={(e) => setEN(e.target.value)}/>
                    </div>

                    <div className="chinese-meaning">
                        <label>翻译成中文的意思 | Meaning in Chinese</label>
                        <input className="chinese-meaning-field" type="text" value={cn} onChange={(e) => setCN(e.target.value)}/>
                    </div>

                    <button onClick={saveWord}>Submit</button>
                </div>
            )}
        </div>
        </>
    );
};