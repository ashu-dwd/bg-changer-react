import React, { useState } from "react";

const App = () => {
  const [color, setColor] = useState("#ffffff");

  const colors = [
    { name: "Red", value: "#ef4444", class: "bg-red-500" },
    { name: "Blue", value: "#3b82f6", class: "bg-blue-500" },
    { name: "Green", value: "#22c55e", class: "bg-green-500" },
    { name: "Yellow", value: "#eab308", class: "bg-yellow-500" },
    { name: "Purple", value: "#a855f7", class: "bg-purple-500" },
    { name: "Pink", value: "#ec4899", class: "bg-pink-500" },
    { name: "Indigo", value: "#6366f1", class: "bg-indigo-500" },
    { name: "Orange", value: "#f97316", class: "bg-orange-500" },
  ];

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl">
          {colors.map((colorItem) => (
            <button
              key={colorItem.name}
              className={`outline-none px-4 py-1 rounded-full shadow-lg text-white ${colorItem.class} hover:opacity-80 transition-all duration-200`}
              onClick={() => setColor(colorItem.value)}
            >
              {colorItem.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
