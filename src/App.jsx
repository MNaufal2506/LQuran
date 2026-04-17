import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Bookmark from "./pages/Bookmark";
import { MdSunny } from "react-icons/md";
import { IoMoon } from "react-icons/io5";

function App() {
  const [dark, setDark] = useState(localStorage.getItem("theme") === "dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white text-black dark:bg-gray-900 dark:text-white transition duration-300">
        
        <button
          onClick={() => setDark(!dark)}
          className="fixed top-4 right-4 z-50 px-4 py-2 rounded-xl 
          bg-gray-800 text-white dark:bg-white dark:text-black shadow"
        >
          {dark ? (<p className="flex items-center text-amber-300"><MdSunny className="mr-1"/> Light</p> ):( <p className="flex items-center text-blue-600"><IoMoon className="mr-1"/> Dark</p>)}
        </button>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/surat/:nomor" element={<Detail />} />
          <Route path="/bookmark" element={<Bookmark />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;