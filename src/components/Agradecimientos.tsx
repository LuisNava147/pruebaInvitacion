export const Agradecimientos = () => {
    return (
      <section className="px-5 py-8 text-center max-w-2xl mx-auto animate-[fadeInUp_0.8s_ease_out]">
        <h3 className="font-cinzel text-2xl md:text-3xl text-vic-gold mb-6 drop-shadow-sm">
          Con el corazón lleno de gratitud
        </h3>
        
        <div className="bg-vic-paper border border-vic-border p-6 md:p-10 rounded-lg shadow-sm relative z-10 before:content-[''] before:absolute before:inset-2.5 before:border before:border-vic-gold/10 before:rounded-sm before:pointer-events-none">
          
          {/* Adorno Superior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Adorno" className="w-4/5 max-w-[400px] mx-auto opacity-70 mb-8" />
          
          {/* Agradecimiento a Dios */}
          <div className="flex flex-col md:flex-row items-center md:text-left gap-4 md:gap-6 mb-8">
            <img src="/corazon.png" alt="Corazón" className="w-\[70px\] h-\[70px\] md:w-\[80px\] md:h-\[80px\] object-contain shrink-0" />
            <div>
              <h4 className="font-cinzel text-xl text-vic-gold mb-2">Primeramente a Dios</h4>
              <p className="font-cormorant text-lg text-[#5a4a42] leading-relaxed">
                Por permitirme llegar a este momento tan especial en mi vida
              </p>
            </div>
          </div>
          
          {/* Separador */}
          <div className="h-px bg-linear-to-r from-transparent via-[#68615a] to-transparent my-8 mx-4 opacity-30"></div>
          
          {/* Agradecimiento a Padres */}
          <div className="flex flex-col md:flex-row items-center md:text-left gap-4 md:gap-6 mb-8">
            <img src="/padres.png" alt="Padres" className="w-\[70px\] h-\[70px\] md:w-\[80px\] md:h-\[80px\] object-contain shrink-0" />
            <div className="w-full text-center md:text-left">
              <h4 className="font-cinzel text-xl text-vic-gold mb-4">En compañía de mis padres:</h4>
              <div className="flex flex-col gap-2">
                <div className="font-vibes text-4xl text-vic-gold tracking-wide drop-shadow-sm">Luis Hernández Ramírez</div>
                <div className="font-vibes text-4xl text-vic-gold tracking-wide drop-shadow-sm">Erendira Nava García</div>
              </div>
            </div>
          </div>
  
          {/* Separador */}
          <div className="h-px bg-linear-to-r from-transparent via-[#68615a] to-transparent my-8 mx-4 opacity-30"></div>
  
          {/* Fecha */}
          <p className="font-cormorant text-xl text-[#5a4a42] mb-6">Mi familia y yo, los esperamos el día</p>
          <img src="/fecha.png" alt="Fecha del evento" className="max-w-[90%] md:max-w-[80%] mx-auto block drop-shadow-sm" />
          
          {/* Adorno Inferior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Adorno" className="w-4/5 max-w-\[400px\] mx-auto opacity-70 mt-10 rotate-180" />
        </div>
      </section>
    );
  };