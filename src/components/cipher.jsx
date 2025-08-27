import { useState, useEffect, useRef } from "react";
import Navbar from "./navbar";
import KeyForm from "./key-form";
import PlaintextForm from "./plaintext-form";
import { encrypt } from "./test";

export default function Cipher() {
  const [keyactive, setKeyActive] = useState(false);
  const [key, setKey] = useState(null);
  const [gotKey, setGotKey] = useState(false);
  const [plaintext, setPlaintext] = useState("example plaintext");
  const [textActive, setTextActive] = useState(false);
  const [ciphertext, setCiphertext] = useState(null);
  const [encrypted, setEncrypted] = useState(false);

  const activateKeyForm = () => {
    setKeyActive((prev) => !prev);
  };

  const handleKeyFormSubmit = (new_key) => {
    setKey(new_key);
    setGotKey(true);
  };

  const handlePlaintextSubmit = (new_plaintext) => {
    setPlaintext(new_plaintext);
    setTextActive(true);
  };

  const handleEncrypt = () => {
    setCiphertext((prev) => {
      return encrypt(key, plaintext);
    });
    setEncrypted(true);
  };

  return (
    <div className="grid grid-cols-1">
      <Navbar />
      <PlaintextForm
        sendPlaintextData={handlePlaintextSubmit}
        initial_text={plaintext}
        textRegistered={textActive}
        handleTextChange={setTextActive}
      />
      {textActive && (
        <button
          className={`border-none w-50 justify-self-center bg-blue-500
                    h-10 hover:bg-blue-600 hover:cursor-pointer active:bg-blue-500 shadow-md shadow-neutral-500
                    m-2 rounded-md`}
          onClick={activateKeyForm}
        >
          select key for encryption
        </button>
      )}
      {keyactive && textActive && (
        <KeyForm plaintext={plaintext} sendKeyInfo={handleKeyFormSubmit} />
      )}
      {gotKey && textActive && (
        <button
          className={`bg-orange-500 w-20 justify-self-center m-2 py-1 px-2 h-10 rounded-md shadow-md shadow-gray-500
                    hover:bg-orange-600 active:bg-orange-500 hover:cursor-pointer`}
          onClick={handleEncrypt}
        >
          encrypt
        </button>
      )}
      {encrypted && (
        <section
          className="border-2 w-85 md:w-200 justify-self-center p-3
                    rounded-md text-left grid grid-cols-1 bg-neutral-800 mt-2 mb-2"
        >
          <div className="text-center text-black bg-orange-500 rounded-t-md">
            output ciphertext:{" "}
          </div>
          <div className="text-neutral-700 p-1 rounded-b-md bg-gray-200">
            <div className="break-all">{ciphertext}</div>
            {/* we need break-all as the ciphertext has no whitespace and so the browser doesnot know when to 
            go to the new line. */}
          </div>
        </section>
      )}
    </div>
  );
}
