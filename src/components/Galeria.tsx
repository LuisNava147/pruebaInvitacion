import { useState } from 'react';

// Arreglo con los nombres de tus imágenes
const fotos = [
  'img/leon.jpg',
  '/imagenD2.jpg',
  '/imagenD3.jpg',
  '/imagenD4.jpg',
  '/imagenD5.jpg',
  '/imagenD6.jpg'
];

export const Galeria = () => {
  // Estado para saber qué índice de foto está abierto (null significa que el visor está cerrado)
  const [fotoActual, setFotoActual] = useState<number | null>(null);

  // Funciones de navegación del visor
  const abrirVisor = (index: number) => setFotoActual(index);
  const cerrarVisor = () => setFotoActual(null);

  const fotoAnterior = (e: React.MouseEvent) => {
    e.stopPropagation(); // Evita que el clic cierre el fondo
    if (fotoActual !== null) {
      setFotoActual(fotoActual === 0 ? fotos.length - 1 : fotoActual - 1);
    }
  };

  const fotoSiguiente = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (fotoActual !== null) {
      setFotoActual(fotoActual === fotos.length - 1 ? 0 : fotoActual + 1);
    }
  };

  return (
    <section className="px-5 py-12 text-center max-w-4xl mx-auto animate-[fadeInUp_0.8s_ease_out]">
      <h3 className="font-cinzel text-2xl md:text-4xl text-vic-gold mb-2 drop-shadow-sm">
        Nuestros Momentos
      </h3>
      <p className="font-vibes text-3xl md:text-4xl text-[#8b5a2b] mb-10">
        Galería de Fotos
      </p>

      {/* Cuadrícula de fotos (Grid) */}
      <div className="bg-vic-paper border border-vic-border p-4 md:p-8 rounded-lg shadow-sm relative z-10 before:content-[''] before:absolute before:inset-2.5 before:border before:border-vic-gold/10 before:rounded-sm before:pointer-events-none">
        
        <img src="/linea-decorativa-removebg-preview.png" alt="Adorno" className="w-4/5 max-w-[400px] mx-auto opacity-70 mb-8" />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 relative z-20">
          {fotos.map((foto, index) => (
            <div 
              key={index} 
              className="relative aspect-square overflow-hidden rounded-md cursor-pointer border-2 border-transparent hover:border-vic-gold transition-colors duration-300 shadow-md group"
              onClick={() => abrirVisor(index)}
            >
              <img 
                src={foto} 
                alt={`Recuerdo ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Capa de brillo al pasar el mouse */}
              <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors duration-300"></div>
            </div>
          ))}
        </div>

        <img src="/linea-decorativa-removebg-preview.png" alt="Adorno" className="w-4/5 max-w-[400px] mx-auto opacity-70 mt-8 rotate-180" />
      </div>

      {/* Lightbox (Visor de pantalla completa) */}
      {fotoActual !== null && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]"
          onClick={cerrarVisor}
        >
          {/* Botón Cerrar */}
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-[110]"
            onClick={cerrarVisor}
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>

          {/* Botón Anterior */}
          <button 
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-[110] p-2"
            onClick={fotoAnterior}
          >
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>

          {/* Imagen Central */}
          <img 
            src={fotos[fotoActual]} 
            alt="Visor" 
            className="max-h-[85vh] max-w-[90vw] object-contain shadow-2xl animate-[scaleIn_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()} // Evita cerrar si tocas la imagen
          />

          {/* Botón Siguiente */}
          <button 
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white transition-colors z-[110] p-2"
            onClick={fotoSiguiente}
          >
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
          
          {/* Contador de fotos */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/70 font-cormorant text-xl tracking-widest">
            {fotoActual + 1} / {fotos.length}
          </div>
        </div>
      )}
    </section>
  );
};