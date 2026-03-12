import { useState, useEffect } from 'react';

// Subcomponente para los cuadritos de tiempo
const TimeBox = ({ value, label }: { value: string, label: string }) => (
  <div className="flex flex-col items-center min-w-\[60px\] md:min-w-\[100px\]">
    <div className="font-vibes text-5xl md:text-7xl leading-none text-[#f8f1e9] drop-shadow-[3px_3px_6px_rgba(0,0,0,0.6)] mb-2 relative after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-3/5 after:h-\[2px\] after:bg-linear-to-r after:from-transparent after:via-vic-border after:to-transparent">
      {value}
    </div>
    <div className="font-cormorant text-sm md:text-xl font-medium tracking-wider text-vic-border uppercase mt-3 drop-shadow-md">
      {label}
    </div>
  </div>
);

export const Contador = () => {
  const [timeLeft, setTimeLeft] = useState({ dias: 0, horas: 0, minutos: 0, segundos: 0 });

  useEffect(() => {
    // La fecha de tu evento según tu código original
    const fechaEvento = new Date('July 13, 2026 00:00:00').getTime();

    const actualizarContador = () => {
      const ahora = new Date().getTime();
      const diferencia = fechaEvento - ahora;

      if (diferencia > 0) {
        setTimeLeft({
          dias: Math.floor(diferencia / (1000 * 60 * 60 * 24)),
          horas: Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutos: Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60)),
          segundos: Math.floor((diferencia % (1000 * 60)) / 1000),
        });
      }
    };

    const timer = setInterval(actualizarContador, 1000);
    actualizarContador(); // Llamada inicial para que no tarde 1 seg en aparecer

    return () => clearInterval(timer);
  }, []);

  // Función para que los números siempre tengan 2 dígitos (ej. "05" en vez de "5")
  const formato = (num: number) => num.toString().padStart(2, '0');

  return (
    <section 
      className="relative w-full py-20 px-4 text-center text-[#f8f1e9] mb-10"
      style={{ backgroundImage: "url('/contador.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed' }}
    >
      {/* Overlay oscuro para que resalte el texto blanco */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>
      
      <div className="max-w-4xl mx-auto rounded-lg p-8 md:p-14 relative z-10 before:content-[''] before:absolute before:inset-4 before:border before:border-white/20 before:rounded-sm before:pointer-events-none">
        
        <h3 className="font-cinzel text-2xl md:text-4xl mb-2 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)] tracking-wide">
          La cuenta regresiva ha comenzado
        </h3>
        <p className="font-cormorant text-xl md:text-3xl italic mb-10 text-vic-border drop-shadow-md">
          Faltan tan solo...
        </p>

        <div className="flex flex-wrap justify-center items-center gap-2 md:gap-6 my-10">
          <TimeBox value={formato(timeLeft.dias)} label="Días" />
          <span className="font-vibes text-4xl md:text-6xl text-[#f8f1e9] opacity-80 -mt-8">:</span>
          <TimeBox value={formato(timeLeft.horas)} label="Horas" />
          <span className="font-vibes text-4xl md:text-6xl text-[#f8f1e9] opacity-80 -mt-8">:</span>
          <TimeBox value={formato(timeLeft.minutos)} label="Minutos" />
          <span className="font-vibes text-4xl md:text-6xl text-[#f8f1e9] opacity-80 -mt-8">:</span>
          <TimeBox value={formato(timeLeft.segundos)} label="Segundos" />
        </div>

        <p className="font-vibes text-4xl md:text-6xl mt-12 tracking-wide drop-shadow-[2px_2px_4px_rgba(0,0,0,0.8)]">
          Para este día tan especial
        </p>
      </div>
    </section>
  );
};