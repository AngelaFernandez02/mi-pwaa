import React from "react";

function MeditationCard({ title, text, video }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md text-center">
      <h2 className="text-2xl font-semibold mb-4">{title}</h2>
      <p className="text-gray-700 mb-4">{text}</p>

      {video && (
        <div className="aspect-w-16 aspect-h-9">
          <iframe 
            src={video} 
            title={title}
            className="w-full h-64 rounded-lg"
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      )}
    </div>
  );
}

export default MeditationCard;
