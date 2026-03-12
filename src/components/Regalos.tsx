export const Regalos = () => {
    return (
      <section className="px-5 py-8 text-center max-w-2xl mx-auto animate-[fadeInUp_0.8s_ease_out]">
        <h3 className="font-cinzel text-2xl md:text-3xl text-vic-gold mb-6 drop-shadow-sm">
          Lluvia de Sobres
        </h3>
        
        <div className="bg-vic-paper border border-vic-border p-8 md:p-10 rounded-lg shadow-sm relative z-10 before:content-[''] before:absolute before:inset-2.5 before:border before:border-vic-gold/10 before:rounded-sm before:pointer-events-none">
          
          {/* Adorno Superior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Adorno victoriano" className="w-4/5 max-w-[400px] mx-auto opacity-70 mb-8" />
          
          <div className="flex flex-col items-center">
            {/* Icono del sobre */}
            <div className="mb-6">
              <img src="/sobre.png" alt="Sobre de regalo" className="w-[80px] md:w-[100px] h-auto opacity-90 drop-shadow-sm" />
            </div>
            
            {/* Mensaje principal destacado */}
            <p className="font-vibes text-4xl md:text-5xl text-vic-gold leading-tight mb-8 max-w-md drop-shadow-[1px_1px_2px_rgba(0,0,0,0.1)]">
              Dios te pague por permitirme escoger mi regalo en lluvia de sobres
            </p>
          </div>
          
          {/* Nota explicativa inferior */}
          <div className="mt-4 p-4 md:p-5 bg-vic-gold/5 rounded-md border-l-4 border-vic-gold">
            <p className="font-cormorant text-lg text-[#5a4a42] italic">
              Tu presencia es nuestro mejor regalo, pero si está dentro de tus posibilidades y deseas hacerme un presente te dejamos esta opción: ¡Lluvia de sobres!
            </p>
          </div>
          
          {/* Adorno Inferior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Línea decorativa floral" className="w-4/5 max-w-[400px] mx-auto opacity-70 mt-10 rotate-180" />
        </div>
      </section>
    );
  };