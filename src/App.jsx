import React, { useState } from 'react';
import axios from 'axios';
import './index.css';
import logo from './assets/logo.png';

const App = () => {
  const [text, setText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [fromLang, setFromLang] = useState('en');
  const [toLang, setToLang] = useState('hi');

  const languages = {
    en: 'English',
    hi: 'Hindi',
    bn: 'Bengali',
    fr: 'French',
    es: 'Spanish',
    de: 'German',
    it: 'Italian',
    ru: 'Russian'
  };

  const handleTranslate = async () => {
    if (!text) {
      alert("Please enter some text to translate.");
      return;
    }

    const options = {
      method: 'POST',
      url: 'https://google-translator9.p.rapidapi.com/v2',
      headers: {
        'x-rapidapi-key': 'cfee292586msh7ad163acf3b3f65p12b22cjsnf845b1161222',
        'x-rapidapi-host': 'google-translator9.p.rapidapi.com',
        'Content-Type': 'application/json'
      },
      data: {
        q: text,
        source: fromLang,
        target: toLang,
        format: 'text'
      }
    };

    try {
      const response = await axios.request(options);
      if (
        response.data &&
        response.data.data &&
        response.data.data.translations &&
        response.data.data.translations[0]?.translatedText
      ) {
        setTranslatedText(response.data.data.translations[0].translatedText);
      } else {
        setTranslatedText("❌ Translation not found in response.");
      }
    } catch (error) {
      console.error("Translation Error:", error);
      setTranslatedText("⚠️ Error during translation.");
    }
  };

  const handleSwitch = () => {
    const temp = fromLang;
    setFromLang(toLang);
    setToLang(temp);
    setTranslatedText('');
  };

  const handleClear = () => {
    setText('');
    setTranslatedText('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(translatedText);
    alert("Text copied!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-blue-400 to-indigo-500 flex items-center justify-center p-4">
      <div className="bg-white/30 backdrop-blur-md shadow-xl border border-white/20 rounded-2xl p-6 max-w-md w-full text-center">

        {/* Logo */}
        <div className="flex justify-center mb-4">
          <img src={logo} alt="Logo" className="h-16 w-auto object-contain" />
        </div>

        <h2 className="text-3xl font-extrabold italic mb-4 text-white drop-shadow-lg tracking-wider">
           Language Translator
        </h2>

        <textarea
          rows="3"
          className="w-full border border-white/40 bg-white/20 backdrop-blur-sm p-3 rounded-lg mb-3 text-gray-900 placeholder-gray-500"
          placeholder="Hello Developer! How are you?"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="flex items-center justify-between mb-3">
          <select
            value={fromLang}
            onChange={(e) => setFromLang(e.target.value)}
            className="border border-white/40 p-2 rounded-md w-[45%] bg-white/20 text-gray-800"
          >
            {Object.entries(languages).map(([code, label]) => (
              <option key={code} value={code}>{label}</option>
            ))}
          </select>

          <button
            onClick={handleSwitch}
            className="text-2xl text-white hover:scale-110 transition"
          >
            ↔️
          </button>

          <select
            value={toLang}
            onChange={(e) => setToLang(e.target.value)}
            className="border border-white/40 p-2 rounded-md w-[45%] bg-white/20 text-gray-800"
          >
            {Object.entries(languages).map(([code, label]) => (
              <option key={code} value={code}>{label}</option>
            ))}
          </select>
        </div>

        <h3 className="text-left font-semibold text-white mb-1">Translation:</h3>
        <div className="bg-white/20 backdrop-blur-sm border border-white/30 p-3 rounded-lg min-h-[60px] text-left text-black mb-3">
          {translatedText || '...'}
        </div>

        {/* Buttons */}
        <div className="flex justify-between gap-3">
          <button
            onClick={handleCopy}
            className="bg-gradient-to-r from-green-400 to-green-600 text-white px-4 py-2 rounded-lg hover:from-green-500 hover:to-green-700 w-full shadow-md"
          >
            ✅ Copy
          </button>
          <button
            onClick={handleClear}
            className="bg-gradient-to-r from-red-400 to-red-600 text-white px-4 py-2 rounded-lg hover:from-red-500 hover:to-red-700 w-full shadow-md"
          >
            🧹 Clear
          </button>
        </div>

        <button
          onClick={handleTranslate}
          className="mt-4 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white py-2 rounded-lg hover:from-blue-600 hover:via-indigo-600 hover:to-purple-700 font-semibold shadow-lg"
        >
          🔁 Translate
        </button>
      </div>
    </div>
  );
};

export default App;
