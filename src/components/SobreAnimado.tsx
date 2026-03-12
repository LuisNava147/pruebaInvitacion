import { useState } from 'react';

// Asegúrate de tener las imágenes del sobre en tu carpeta de assets o public
export const SobreAnimado = ({ onAbrir }: { onAbrir: () => void }) => {
  const [estaAbierto, setEstaAbierto] = useState(false);
  const [desmontar, setDesmontar] = useState(false);

  const manejarClic = () => {
    if (estaAbierto) return;
    
    setEstaAbierto(true);
    
    // Simular el tiempo de la animación antes de revelar la invitación
    setTimeout(() => {
      setDesmontar(true);
      onAbrir(); // Le avisa a App.tsx que ya puede mostrar el resto
    }, 1500); 
  };

  if (desmontar) return null;

  return (
    <div 
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#facbcb] transition-opacity duration-1000 ${
        estaAbierto ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ backgroundImage: "url('/rosegold.jpg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div 
        className="relative w-[90vmin] h-[90vmin] max-w-\[550px\] max-h-\[550px\] cursor-pointer animate-[flotar_3s_ease-in-out_infinite_alternate]"
        onClick={manejarClic}
      >
        {/* Sobre Cerrado */}
        <img 
          src="img/sobrecarta.png" 
          alt="Sobre cerrado" 
          className={`absolute inset-0 w-full h-full object-contain drop-shadow-2xl transition-all duration-700 ${
            estaAbierto ? 'opacity-0 scale-90 -rotate-6' : 'opacity-100 scale-100 rotate-0'
          }`}
        />
        
        {/* Sobre Abierto */}
        <img 
          src="img/sobrecarta-abierto.png" 
          alt="Sobre abierto" 
          className={`absolute inset-0 w-full h-full object-contain drop-shadow-2xl transition-all duration-700 ${
            estaAbierto ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-110 rotate-6'
          }`}
        />
      </div>

      <p className="font-vibes text-4xl md:text-5xl text-black text-center mt-6 drop-shadow-md px-4">
        Haz clic en el sobre para <br/> abrir la invitación
      </p>

      {/* Efecto de flash blanco que tenías en tu JS original */}
      <div className={`fixed inset-0 bg-white z-\[60\] pointer-events-none transition-opacity duration-300 ${estaAbierto ? 'opacity-90 animate-pulse' : 'opacity-0'}`}></div>
    </div>
  );
};