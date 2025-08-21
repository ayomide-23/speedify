import { useState } from "react";

export default function App(){
    const [loading, setloading] = useState(false);

    const handlebutton = async () => {
        setloading(true);
        const latency = await pingtest();
        const download = await downloads()
        const upload = await uploadTest(); 
        setloading(false);
        alert(`Ping: ${latency} ms\nDownload: ${download} Mbps\nUpload: ${upload} Mbps`);

    }
    const downloads = async () =>{
        const start = Date.now(); //start a stopwatch
        const res = await fetch("http://localhost:5000/api/download");
        const blob = await res.blob(); // wait for file to finish downloading
        const end = Date.now(); //stop the stopwatch
        const sizemb = blob.size/ (1024 * 1024); //converting file size from bytes to mb
        const durationsec = (end-start)/1000; // how many seconds it took
        const speed = (sizemb * 8)/durationsec; // calculating spped in mbps
        return speed.toFixed(2); //rounded it up to 2 decimal place
    }

    const pingtest = async () =>{ // testing how fast to reach the server
        const start = Date.now();
        const res = await fetch("http://localhost:5000/api/ping");
        const end = Date.now();
        const diff = end -start;
        return diff;
    }

const uploadTest = async () => {
  const payload = { data: "a".repeat(5 * 1024 * 1024) }; // 5MB
  const start = Date.now();
  const res = await fetch("http://localhost:5000/api/upload", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
  const end = Date.now();
  const durationSec = (end - start) / 1000;
  const speedMbps = (5 * 8) / durationSec;
  return speedMbps.toFixed(2);
};    
    return (
        <div className="min-h-screen box-border bg-black text-white">
            <nav className="font-bold text-5xl p-6 italic">
                <h1>Speed<span className="text-red-600 italic">ify</span></h1>
            </nav>
            <div className="flex  flex-col items-center justify-center min-h-[80vh]">
                <p className="text-white italic">Test your internet download speed</p>
                <button onClick={handlebutton} className="text-white bg-red-600 py-3 px-6 rounded-full font-bold mt-4 hover:bg-red-700 hover:scale-105 hover:shadow-xl transition-transform duration-300 ease-in-out">
                    Test speed
                </button>
            </div>
            {loading && (
                <div className="fixed inset-0 flex items-center justify-center bg-black  bg-opacity-50">
                    <div className="p-8 flex flex-col items-center">
                        <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin">
                            <p className="mt-4 text-black font-semibold italic">
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}