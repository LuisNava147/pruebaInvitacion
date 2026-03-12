export const Versiculo = () => {
    return (
      <section className="px-5 py-8 text-center max-w-2xl mx-auto animate-[fadeInUp_0.8s_ease_out]">
        <h3 className="font-cinzel text-3xl text-vic-gold mb-6 drop-shadow-sm">
          Versículo bíblico
        </h3>
        
        <div className="bg-white border border-vic-border p-8 md:p-10 rounded-lg shadow-sm relative z-10 before:content-[''] before:absolute before:inset-2.5 before:border before:border-vic-gold/10 before:rounded-sm before:pointer-events-none">
          
          {/* Adorno Superior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Adorno victoriano" className="w-4/5 max-w-[400px] mx-auto opacity-70 mb-8" />
          
          <div className="flex flex-col items-center font-cormorant text-[#5a4a42]">
            {/* Icono Biblia */}
            <img src="/bibliaaa.png" alt="Icono biblia" className="w-\[80px\] md:w-\[90px\] mb-6 opacity-80" />
            
            {/* Contenido del texto */}
            <div className="text-center px-2 md:px-6">
              <p className="text-xl md:text-2xl italic leading-relaxed mb-4 text-\[#5d3a2e\]">
                "El que habita al abrigo del Altísimo Morará bajo la sombra del Omnipotente. Diré yo a Jehová: Esperanza mía, y castillo mío; Mi Dios, en quien confiaré. Él te librará del lazo del cazador, De la peste destructora. Con sus plumas te cubrirá, Y debajo de sus alas estarás seguro; Escudo y adarga es su verdad."
              </p>
              <p className="text-lg md:text-xl font-medium text-vic-gold mt-6 tracking-wide">
                Salmo 91:1-4
              </p>
            </div>
          </div>
          
          {/* Adorno Inferior (Rotado) */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Línea decorativa floral" className="w-4/5 max-w-\[400px\] mx-auto opacity-70 mt-8 rotate-180" />
          
        </div>
      </section>
    );
  };