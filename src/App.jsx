import { useState } from "react";
import Toggle from "./toggle";

export default function App(){
    const [loading, setloading] = useState(false);
    const [ping, setping] = useState(null);
    const [download, setdownload] = useState(null);
    const [upload, setupload] = useState(null);
    const [testCompleted, setTestCompleted] = useState(false);

    const handlebutton = async () => {
        setping(null);
        setdownload(null);
        setupload(null);
        setloading(true);

        const latency = await pingtest();
        const downloadspeed = await downloads();
        const uploadspeed = await uploadTest();

        setdownload(downloadspeed);
        setupload(uploadspeed);
        setping(latency);
        setloading(false);
        setTestCompleted(true);
    };

    const handleShare = () => {
       if (navigator.share) {
            navigator.share({
            title: "Speedify Results",
            text: `Ping: ${ping} ms\nDownload: ${download} Mbps\nUpload: ${upload} Mbps`,
            url: window.location.href,
         });
        } else {
           alert("Sharing not supported on this browser.");
        }
    };

    const downloads = async () =>{
        const start = Date.now(); //start a stopwatch
        const res = await fetch("https://speedify-54x8.onrender.com/api/download");
        const blob = await res.blob(); // wait for file to finish downloading
        const end = Date.now(); //stop the stopwatch
        const sizemb = blob.size/ (1024 * 1024); //converting file size from bytes to mb
        const durationsec = (end-start)/1000; // how many seconds it took
        const speed = (sizemb * 8)/durationsec; // calculating spped in mbps
        return speed.toFixed(2); //rounded it up to 2 decimal place
    }

    const pingtest = async () =>{ // testing how fast to reach the server
        const start = Date.now();
        const res = await fetch("https://speedify-54x8.onrender.com/api/ping");
        const end = Date.now();
        const diff = end -start;
        return diff;
    }

   const uploadTest = async () => {
        const payload = { data: "a".repeat(5 * 1024 * 1024) }; // 5MB
        const start = Date.now();
        const res = await fetch("https://speedify-54x8.onrender.com/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        const end = Date.now();
        const durationSec = (end - start) / 1000;
        const speedMbps = (5 * 8) / durationSec;
        return speedMbps.toFixed(2);
    };    



    function SpeedMetric({ label, value, unit }) {
       const percentage = Math.min((value / 100) * 100, 100);

      return (
           <div className="text-left">
               <div className="flex justify-between mb-1">
                  <span className="text-lg font-medium">{label}</span>
                  <span className="text-lg font-semibold">{value} {unit}</span>
                </div>
                <div className="w-full bg-white/20 rounded-full h-3">
                   <div className="bg-red-600 h-3 rounded-full transition-all duration-700 ease-out" style={{ width: `${percentage}%` }}></div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen box-border bg-white text-black dark:bg-black dark:text-white transition-colors duration-300">
            <nav className="font-bold text-5xl p-6 italic">
                <h1>Speed<span className="text-red-600 italic">ify</span></h1>
            </nav>
            <div className="absolute top-6 right-6">
              <button onClick={handleShare} className=" hover:text-red-500 transition">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.53.5 1.22.81 2 .81 
                      1.66 0 3-1.34 3-3s-1.34-3-3-3-3 
                      1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.81 9 6 9c-1.66 
                      0-3 1.34-3 3s1.34 3 3 3c.81 
                      0 1.5-.31 2.04-.81l7.12 4.19c-.05.21-.08.43-.08.65 
                      0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 
                      2.92-2.92-1.31-2.92-2.92-2.92z"/>
                    </svg>
                </button>
            </div>
            <div className="flex  flex-col items-center justify-center mt-5">
                <p className="italic">Test your internet download speed</p>
            </div>
            {loading && (
                <div className="fixed inset-0 flex items-center justify-center bg-white dark:bg-black  bg-opacity-50">
                    <div className="p-8 flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin">
                            <p className="mt-4 text-black font-semibold italic">
                            </p>
                        </div>
                    </div>
                </div>
            )} 
            {ping !== null && download !== null && upload !== null && (
               <div className="flex justify-center mt-10">
                   <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-8 w-[360px] text-center transition-all duration-500">
                      <h2 className="text-3xl font-semibold mb-6 tracking-wide">Speed Test <span className="italic text-red-600">Results</span></h2>
                      <div className="space-y-6">
                           <SpeedMetric label="Ping" value={ping} unit="ms" />
                           <SpeedMetric label="Download" value={download} unit="Mbps" />
                           <SpeedMetric label="Upload" value={upload} unit="Mbps" />
                        </div>
                    </div>
                </div>
            )}

            {!loading && !testCompleted && (
                <div className="flex flex-col items-center justify-center">
                    <button onClick={handlebutton} className="bg-red-600 py-3 px-6 rounded-full font-bold mt-4 hover:bg-red-700 hover:scale-105 hover:shadow-xl transition-transform duration-300 ease-in-out">
                    Test speed
                     </button>
                </div>
            )}

            {!loading && testCompleted && (
               <div className="flex flex-col items-center justify-center">
                   <button onClick={handlebutton} className="mt-8 font-semibold py-2 px-6 bg-black text-white rounded-full transition-all duration-300 ease-in-out dark:bg-white dark:text-black">
                    Run Test Again
                   </button>
                </div>
            )}
            <div className="fixed bottom-6 left-6 z-50">
                <Toggle/>
            </div>
        </div>
    )
}