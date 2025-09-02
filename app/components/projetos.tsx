"use client";
import { useState } from "react";

export const Projetos = () => {
  const [count, setCount] = useState(3);
  return (
    <div className="max-w-lg mb-8 text-center">
      <h2 className="text-xl font-semibold mb-4 text-foreground">Projetos {count}</h2>
      <div className="flex gap-2 justify-center">
        <button 
          className="bg-green-500 text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors cursor-pointer font-medium"
          onClick={() => setCount(count + 1)}
        >
          Adicionar +
        </button>
        <button 
          className="bg-destructive text-white px-4 py-2 rounded-md hover:bg-destructive/90 transition-colors cursor-pointer font-medium"
          onClick={() => setCount(count - 1)}
        >
          Diminuir -
        </button>
      </div>
    </div>
  );
};