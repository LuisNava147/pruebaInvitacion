export const Confirmacion = () => {
    return (
      <section className="px-5 py-8 text-center max-w-2xl mx-auto animate-[fadeInUp_0.8s_ease_out]">
        <h3 className="font-cinzel text-2xl md:text-3xl text-vic-gold mb-6 drop-shadow-sm">
          Confirmación de Asistencia
        </h3>
        
        <div className="bg-vic-paper border border-vic-border p-8 md:p-10 rounded-lg shadow-sm relative z-10 before:content-[''] before:absolute before:inset-2.5 before:border before:border-vic-gold/10 before:rounded-sm before:pointer-events-none">
          
          {/* Adorno Superior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Adorno victoriano" className="w-4/5 max-w-[400px] mx-auto opacity-70 mb-8" />
          
          <div className="flex flex-col items-center">
            <p className="font-cormorant text-lg md:text-xl text-[#5a4a42] leading-relaxed mb-8 max-w-lg">
              Estaríamos sumamente felices y encantados de contar con tu presencia en este día tan especial para nosotros. Por favor confirma tu asistencia antes del 1 de Julio de 2025.
            </p>
            
            {/* Botón de WhatsApp */}
            <a 
              href="https://wa.me/524421767750?text=¡Sí!%20Voy%20a%20asistir%20a%20tus%20XIV%20Años%20🥳" 
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center bg-[#25D366] text-white px-6 py-3 rounded-full font-cinzel text-base md:text-lg transition-all duration-300 hover:bg-[#128C7E] hover:-translate-y-1 shadow-[0_3px_10px_rgba(37,211,102,0.3)] hover:shadow-[0_5px_15px_rgba(18,140,126,0.4)]"
            >
              <img src="/whatsapplogo.png" alt="WhatsApp" className="w-6 h-6 mr-3 filter brightness-0 invert" />
              Confirmar Asistencia
            </a>
          </div>
          
          {/* Adorno Inferior */}
          <img src="/linea-decorativa-removebg-preview.png" alt="Línea decorativa floral" className="w-4/5 max-w-[400px] mx-auto opacity-70 mt-10 rotate-180" />
        </div>
      </section>
    );
  };