export const Vestimenta = () => {
    return (
      <section className="px-5 py-8 text-center max-w-2xl mx-auto animate-[fadeInUp_0.8s_ease_out]">
        <h3 className="font-cinzel text-2xl md:text-3xl text-vic-gold mb-6 drop-shadow-sm">
          Código de Vestimenta
        </h3>
        
        <div className="bg-vic-paper border border-vic-border p-6 md:p-10 rounded-lg shadow-sm relative z-10 before:content-[''] before:absolute before:inset-2.5 before:border before:border-vic-gold/10 before:rounded-sm before:pointer-events-none">
          
          {/* Adorno Superior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Adorno victoriano" className="w-4/5 max-w-[400px] mx-auto opacity-70 mb-8" />
          
          {/* Para Ellas */}
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 my-6">
            <img src="/vestidomujer.png" alt="Vestimenta dama" className="w-20 h-20 object-contain shrink-0" />
            <div className="flex flex-col items-center md:items-start">
              <h4 className="font-cinzel text-xl md:text-2xl text-vic-gold mb-3">Para Ellas</h4>
              <ul className="text-left font-cormorant text-lg text-[#5a4a42] space-y-2">
                <li className="relative pl-6 before:content-['•'] before:text-vic-gold before:text-2xl before:absolute before:left-0 before:-top-1.5">
                  Vestido largo o de cóctel elegante
                </li>
              </ul>
            </div>
          </div>
          
          {/* Separador Decorativo */}
          <div className="h-px bg-gradient-to-r from-transparent via-[#68615a] to-transparent my-8 mx-4 opacity-30"></div>
          
          {/* Para Ellos */}
          <div className="flex flex-col md:flex-row items-center md:items-start text-center md:text-left gap-6 my-6">
            <img src="/trajehombre.png" alt="Vestimenta caballero" className="w-20 h-20 object-contain shrink-0" />
            <div className="flex flex-col items-center md:items-start">
              <h4 className="font-cinzel text-xl md:text-2xl text-vic-gold mb-3">Para Ellos</h4>
              <ul className="text-left font-cormorant text-lg text-[#5a4a42] space-y-2">
                <li className="relative pl-6 before:content-['•'] before:text-vic-gold before:text-2xl before:absolute before:left-0 before:-top-1.5">
                  Traje formal
                </li>
              </ul>
            </div>
          </div>
          
          {/* Adorno Inferior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Línea decorativa floral" className="w-4/5 max-w-\[400px\] mx-auto opacity-70 mt-8 rotate-180" />
        </div>
      </section>
    );
  };