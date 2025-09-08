import React, { useCallback, useEffect, useState, useRef } from "react";

const App = () => {
  const [length, setLength] = useState(8);
  const [numAllowed, setNumAllowed] = useState(false);
  const [chr, setChr] = useState(false);
  const [password, setPassword] = useState("");

  const passwordRef = useRef(null);

  const copyPassword = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 100);
    window.navigator.clipboard.writeText(password);
  }, [password]);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numAllowed) {
      str += "0123456789";
    }
    if (chr) {
      str += "#!#$%^&*()-+";
    }
    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, chr, numAllowed, setPassword]);
  useEffect(() => {
    passwordGenerator();
  }, [length, chr, numAllowed, passwordGenerator]);

  return (
    <div className=" w-full max-w-md mx-auto rounded-xl my-15 px-4 py-4 text-black-600 bg-gray-700">
      <h1 className=" text-white text-center py-2">Password Generator</h1>
      <div className=" relative bottom-0 flex  shadow rounded-lg overflow-hidden mb-4">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-2 px-3 bg-white"
          placeholder="password"
          readOnly
          ref={passwordRef}
        ></input>
        <button
          onClick={copyPassword}
          className="outline-1 bg-blue-800 text-white px-2 py-0.5"
        >
          copy
        </button>
      </div>
      <div className="flex text-sm gap-x-2">
        <div className="flex items-center gap-x-1 text-white">
          <input
            type="range"
            min={6}
            max={100}
            value={length}
            className="cursor-pointer"
            onChange={(e) => setLength(e.target.value)}
          ></input>
          <label>Length:{length}</label>
        </div>
        <div className="flex items-center gap-x-1 text-white">
          <input
            type="checkbox"
            defaultChecked={numAllowed}
            onChange={() => {
              setNumAllowed((prev) => !prev);
            }}
          ></input>
          <label>Numbers</label>
        </div>
        <div className="flex items-center gap-x-1 text-white">
          <input
            type="checkbox"
            defaultChecked={chr}
            onClick={() => {
              setChr((prev) => !prev);
            }}
          ></input>
          <label>Special Characters</label>
        </div>
      </div>
    </div>
  );
};

export default App;
