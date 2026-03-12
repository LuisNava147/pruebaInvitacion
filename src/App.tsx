import { useState } from 'react';
import { SobreAnimado } from './components/SobreAnimado';
import { Musica } from './components/Musica';
import { Versiculo } from './components/Versiculo';
import { Agradecimientos } from './components/Agradecimientos';
import { Contador } from './components/Contador';
import { Ubicacion } from './components/Ubicacion';
import { Vestimenta } from './components/Vestimenta';
import { Confirmacion } from './components/Cofirmacion';
import { Regalos } from './components/Regalos';
import { Galeria } from './components/Galeria';

function App() {
  const [invitacionAbierta, setInvitacionAbierta] = useState(false);

  return (
    <>
      {/* Componente del sobre que cubre toda la pantalla inicialmente */}
      {!invitacionAbierta && (
        <SobreAnimado onAbrir={() => setInvitacionAbierta(true)} />
      )}

      {/* Contenedor Principal de la Invitación */}
      <main 
        className={`max-w-xl mx-auto min-h-screen bg-white/85 shadow-2xl relative transition-opacity duration-1000 ${
          invitacionAbierta ? 'opacity-100' : 'opacity-0 h-screen overflow-hidden'
        }`}
      >
        {/* Sección 1: Foto a pantalla completa (portadaXIVD.png) */}
        <section className="w-full h-screen relative overflow-hidden">
          <img 
            src="img/prueba.jpeg" 
            alt="Fotografía principal" 
            className="w-full h-full object-cover object-center"
          />
        </section>

        {/* Espacio para las siguientes secciones... */}


        {/* Sección de Música */}
        <Musica />
        <Versiculo />
        <Agradecimientos />
        <Contador />
        <Ubicacion />
        <Vestimenta />
        <Confirmacion />
        <Regalos />
        <Galeria />
      </main>
    </>
  );
}

export default App;