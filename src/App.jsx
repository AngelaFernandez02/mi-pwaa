import React, { useState } from "react";
import MeditationCard from "./components/MeditationCard";

const meditaciones = [
  { 
    id: 1, 
    title: "Respira y relájate", 
    text: "Cierra los ojos y respira profundamente...",
    video: "https://www.youtube.com/embed/ZToicYcHIOU" // ejemplo de YouTube
  },
  { 
    id: 2, 
    title: "Conciencia plena", 
    text: "Observa tus pensamientos sin juzgarlos...",
    video: "https://www.youtube.com/embed/inpok4MKVLM"
  },
  { 
    id: 3, 
    title: "Gratitud diaria", 
    text: "Piensa en tres cosas por las que estás agradecido hoy.",
    video: "https://www.youtube.com/embed/O-6f5wQXSu8"
  }
];

function App() {
  const [index, setIndex] = useState(0);

  const nextMeditation = () => {
    setIndex((prev) => (prev + 1) % meditaciones.length);
  };

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center justify-center p-6">
      <h1 className="text-4xl font-bold mb-2">Meditaciones Diarias</h1>
      <p className="text-lg mb-6 text-gray-700">Un momento para tu mente y tu alma</p>

      <MeditationCard 
        title={meditaciones[index].title} 
        text={meditaciones[index].text} 
        video={meditaciones[index].video}
      />

      <button 
        onClick={nextMeditation} 
        className="mt-6 px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
      >
        Siguiente
      </button>
    </div>
  );
}

export default App;
