import { useState, useEffect } from "react";

export default function Toggle(){
    const [theme, settheme] = useState(()=>{
        if(typeof window !== "undefined"){
            const savedtheme = localStorage.getItem("theme");
            if(savedtheme){
                return savedtheme;
            }
            //falling back to system prefrence
            const darktheme= window.matchMedia("(prefers-color-scheme: dark)").matches;
            return darktheme ? "dark" : "light";
        }
        return "light";
    })
    useEffect(()=>{
        const root = window.document.documentElement;
        if(theme === "dark"){
            root.classList.add("dark");
        }else{
            root.classList.remove("dark");
        }
        localStorage.setItem("theme", theme);
    }, [theme])

    return(
        <>
          <button
            onClick={()=> settheme(theme === "dark" ? "light" : "dark")}
            className="  p-3 rounded-full shadow-lg hover:scale-105 transition"
          >
            {theme === "light" ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
                </svg>
            ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-8.66l-.71.71M4.05 4.05l.71.71M21 12h-1M4 12H3m16.95 4.95l-.71-.71M4.05 19.95l.71-.71M12 7a5 5 0 100 10a5 5 0 000-10z" />
                </svg>
            )}
          </button>
        </>
    )
}