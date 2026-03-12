export const Ubicacion = () => {
    return (
      <section className="px-5 py-8 text-center max-w-2xl mx-auto animate-[fadeInUp_0.8s_ease_out]">
        <h3 className="font-cinzel text-2xl md:text-3xl text-vic-gold mb-6 drop-shadow-sm">
          Ceremonia & Recepción
        </h3>
        
        <div className="bg-vic-paper border border-vic-border p-6 md:p-10 rounded-lg shadow-sm relative z-10 before:content-[''] before:absolute before:inset-2.5 before:border before:border-vic-gold/10 before:rounded-sm before:pointer-events-none">
          
          {/* Adorno Superior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Adorno victoriano" className="w-4/5 max-w-[400px] mx-auto opacity-70 mb-8" />
          
          {/* Ceremonia Religiosa */}
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 my-6">
            <img src="/lldm.png" alt="Iglesia" className="w-20 h-20 opacity-90 object-contain shrink-0" />
            <div className="font-cormorant text-lg text-\[#8b5a2b\] space-y-1">
              <h4 className="font-cinzel text-xl md:text-2xl text-vic-gold mb-3">Ceremonia Religiosa</h4>
              <p>13 de Julio de 2025</p>
              <p className="font-semibold italic text-vic-gold text-xl">10:00 horas</p>
              <p>Iglesia la Luz del Mundo</p>
              <p>Calle 15, entre Av. 12 - Col. Lomas de Casablanca</p>
              <p>Querétaro, Qro</p>
              
              <div className="mt-5">
                <a 
                  href="https://maps.app.goo.gl/5DPhD9Sw37bn14jD7" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center bg-vic-brown text-[#f8f1e9] px-5 py-2.5 rounded-full font-cinzel text-base transition-all duration-300 hover:bg-vic-gold hover:-translate-y-0.5 shadow-md border border-vic-gold"
                >
                  <img src="/maps.png" alt="Mapa" className="w-4 h-4 mr-2" />
                  Ver ubicación en mapa
                </a>
              </div>
            </div>
          </div>
          
          {/* Separador Decorativo */}
          <div className="h-px bg-linear-to-r from-transparent via-[#68615a] to-transparent my-8 mx-4 opacity-30"></div>
          
          {/* Recepción */}
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 my-6">
            <img src="/recepcion.png" alt="Recepción" className="w-20 h-20 opacity-90 object-contain shrink-0" />
            <div className="font-cormorant text-lg text-\[#8b5a2b\] space-y-1">
              <h4 className="font-cinzel text-xl md:text-2xl text-vic-gold mb-3">Recepción</h4>
              <p>13 de Julio de 2025</p>
              <p className="font-semibold italic text-vic-gold text-xl">14:00 horas</p>
              <p>Hacienda Los Potrillos</p>
              <p>Av Tlacote s/n, frente al campo militar</p>
              <p>Querétaro, Qro</p>
              
              <div className="mt-5">
                <a 
                  href="https://maps.app.goo.gl/TQiXokoyRigEABA27" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center bg-vic-brown text-[#f8f1e9] px-5 py-2.5 rounded-full font-cinzel text-base transition-all duration-300 hover:bg-vic-gold hover:-translate-y-0.5 shadow-md border border-vic-gold"
                >
                  <img src="/maps.png" alt="Mapa" className="w-4 h-4 mr-2" />
                  Ver ubicación en mapa
                </a>
              </div>
            </div>
          </div>
          
          {/* Adorno Inferior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Línea decorativa floral" className="w-4/5 max-w-\[400px\] mx-auto opacity-70 mt-8 rotate-180" />
        </div>
      </section>
    );
  };