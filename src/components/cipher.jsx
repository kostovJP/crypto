import { useState, useEffect, useRef } from "react";
import Navbar from "./navbar";
import KeyForm from "./key-form";
import PlaintextForm from "./plaintext-form";


export default function Cipher(){
    const [keyactive, setKeyActive] = useState(false);
    const [key, setKey] = useState(null);
    const [gotKey, setGotKey] = useState(false);
    const [plaintext, setPlaintext] = useState("example plaintext");
    const [textActive, setTextActive] = useState(false);

    const activateKeyForm = () => {
        setKeyActive(prev => !prev);
    }

    const handleKeyFormSubmit = (new_key) => {
        setKey(new_key); 
        setGotKey(true);
    }

    const handlePlaintextSubmit = (new_plaintext) => {
        setPlaintext(new_plaintext);
        setTextActive(true);
    }

    return (
        <div className="grid grid-cols-1">
            <Navbar/>
            <PlaintextForm sendPlaintextData={handlePlaintextSubmit} initial_text={plaintext}/>
            {textActive&& <button
                className={`border-none w-50 justify-self-center bg-blue-500
                    h-10 hover:bg-blue-600 hover:cursor-pointer active:bg-blue-500 shadow-md shadow-neutral-500
                    m-2 rounded-md`}
                onClick={activateKeyForm}
            >
                select key for encryption
            </button>}
            {keyactive && <KeyForm plaintext={plaintext} sendKeyInfo={handleKeyFormSubmit}/>}
            {(gotKey && textActive) && <button
                className={`bg-orange-500 w-20 justify-self-center m-2 py-1 px-2 h-10 rounded-md shadow-md
                    hover:bg-orange-600 active:bg-orange-500 hover:cursor-pointer`}
            >
                encrypt
            </button>}
        </div>
    )
}