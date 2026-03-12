import { useState, useRef } from 'react';

export const Musica = () => {
  const [reproduciendo, setReproduciendo] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (reproduciendo) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setReproduciendo(!reproduciendo);
    }
  };

  return (
    <section className="px-5 py-8 text-center max-w-2xl mx-auto animate-[fadeInUp_0.8s_ease_out]">
      <div className="bg-white border border-vic-border p-8 rounded-lg shadow-sm relative z-10 before:content-[''] before:absolute before:inset-2.5 before:border before:border-vic-gold/10 before:rounded-sm before:pointer-events-none">
        
        {/* Adorno Superior */}
        <img src="/linea-decorativa-removebg-preview.png" alt="Adorno victoriano" className="w-4/5 max-w-[400px] mx-auto opacity-70 mb-6" />
        
        {/* Imagen de Dana */}
        <div className="flex justify-center mb-4">
          <img src="/DANAA.jpg" alt="Dana" className="w-\[150px\] md:w-\[180px\] object-cover shadow-sm" />
        </div>
        
        {/* Texto */}
        <p className="font-vibes text-4xl text-vic-gold mb-6 drop-shadow-sm leading-tight">
          Reproduce mi canto favorita
        </p>
        
        {/* Reproductor interactivo */}
        <div className="flex justify-center cursor-pointer" onClick={togglePlay}>
          <img 
            src={reproduciendo ? "/audio2.png" : "/audio1.png"} 
            alt="Reproductor musical" 
            className="w-full max-w-\[200px\] transition-transform duration-300 hover:scale-105 drop-shadow-sm" 
          />
        </div>
        
        {/* Adorno Inferior (Rotado) */}
        <img src="/linea-decorativa-removebg-preview.png" alt="Línea decorativa floral" className="w-4/5 max-w-\[400px\] mx-auto opacity-70 mt-8 rotate-180" />
        
        {/* Etiqueta de audio oculta */}
        <audio 
          ref={audioRef} 
          src="/el amor del señor (online-audio-converter.com).mp3" 
          loop 
        />
      </div>
    </section>
  );
};