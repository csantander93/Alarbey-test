import './Clients.css';

// Importamos todas las imágenes en formato WebP
import balanz from '../../assets/img-clients/balanz.webp';
import bancor from '../../assets/img-clients/bancor.webp';
import bcobacs from '../../assets/img-clients/bcobacs.webp';
import bcobica from '../../assets/img-clients/bcobica.webp';
import bcocoinag from '../../assets/img-clients/bcocoinag.webp';
import bcocolumbia from '../../assets/img-clients/bcocolumbia.webp';
import bcocomafi from '../../assets/img-clients/bcocomafi.webp';
import bcocorp from '../../assets/img-clients/bcocorp.webp';
import bcocorrientes from '../../assets/img-clients/bcocorrientes.webp';
import bcodelsol from '../../assets/img-clients/bcodelsol.webp';
import bcodino from '../../assets/img-clients/bcodino.webp';
import bcoentrerios from '../../assets/img-clients/bcoentrerios.webp';
import bcojulio from '../../assets/img-clients/bcojulio.webp';
import bcoficohsa from '../../assets/img-clients/bcoficohsa.webp';
import bcogalicia from '../../assets/img-clients/bcogalicia.webp';
import bcohipotecario from '../../assets/img-clients/bcohipotecario.webp';
import bcoicbc from '../../assets/img-clients/bcoicbc.webp';
import bcoind from '../../assets/img-clients/bcoind.webp';
import bcomacro from '../../assets/img-clients/bcomacro.webp';
import bcomariva from '../../assets/img-clients/bcomariva.webp';
import bcomeridian from '../../assets/img-clients/bcomeridian.webp';
import bcomunicipal from '../../assets/img-clients/bcomunicipal.webp';
import bconacion from '../../assets/img-clients/bconacion.webp';
import bcopat from '../../assets/img-clients/bcopat.webp';
import bcopiano from '../../assets/img-clients/bcopiano.webp';
import bcorioja from '../../assets/img-clients/bcorioja.webp';
import bcoroela from '../../assets/img-clients/bcoroela.webp';
import bcosaenz from '../../assets/img-clients/bcosaenz.webp';
import bcosanjuan from '../../assets/img-clients/bcosanjuan.webp';
import bcosantacruz from '../../assets/img-clients/bcosantacruz.webp';
import bcosantafe from '../../assets/img-clients/bcosantafe.webp';
import bcosantiago from '../../assets/img-clients/bcosantiago.webp';
import bcoservfin from '../../assets/img-clients/bcoservfin.webp';
import bcoservtrans from '../../assets/img-clients/bcoservtrans.webp';
import bcosucredito from '../../assets/img-clients/bcosucredito.webp';
import bcotoyota from '../../assets/img-clients/bcotoyota.webp';
import bcovalores from '../../assets/img-clients/bcovalores.webp';
import bibank from '../../assets/img-clients/bibank.webp';
import brubank from '../../assets/img-clients/brubank.webp';
import cajadevalores from '../../assets/img-clients/cajadevalores.webp';
import redlink from '../../assets/img-clients/redlink.webp';
import coopeande from '../../assets/img-clients/coopeande.webp';
import creditoregional from '../../assets/img-clients/creditoregional.webp';
import gire from '../../assets/img-clients/gire.webp';
import interbank from '../../assets/img-clients/interbank.webp';
import mercantil from '../../assets/img-clients/mercantil.webp';
import montemar from '../../assets/img-clients/montemar.webp';
import naranjax from '../../assets/img-clients/naranjax.webp';
import reba from '../../assets/img-clients/reba.webp';
import sancorseguros from '../../assets/img-clients/sancorseguros.webp';
import uala from '../../assets/img-clients/uala.webp';
import uilo from '../../assets/img-clients/uilo.webp';
import AnimatedCounter from '../animated-counter/AnimatedCounter';
import bcocomercio from '../../assets/img-clients/bcocomercio.webp';
import mercedes from '../../assets/img-clients/mercedes.webp';
import tarjetanaranja from '../../assets/img-clients/tarjetanaranja.webp';
import GPAT from '../../assets/img-clients/GPAT.webp';
import NAVE from '../../assets/img-clients/NAVE.webp';
import cajadeahorrospa from '../../assets/img-clients/cajadeahorrospa.webp';

// Mapeo de nombres de clientes a sus imágenes importadas
const clientImages = [
  bcosaenz, bcocorp, bcoind, bcopat, bcorioja, bcobica, bcodino, bcobacs, bcoentrerios, 
  bcosanjuan, bcosantacruz, bcosantafe, brubank, uilo, uala, bcodelsol, naranjax, tarjetanaranja, bibank, 
  bcocorrientes, bancor, bcovalores, bcomunicipal, bcosantiago, bcoservtrans, bcoroela, bcopiano, 
  bcotoyota, bcocomafi, bcogalicia, bcohipotecario, cajadevalores, bcomariva, 
  bcoservfin, bcocoinag, reba, bcomeridian, bcocolumbia, bconacion, montemar,
  bcoicbc, gire, bcosucredito, bcojulio, creditoregional, balanz, 
  bcomacro, interbank, sancorseguros, bcocomercio, mercedes, redlink, GPAT, NAVE, cajadeahorrospa
];

const clientNames = [
  "Banco Saenz", "Banco de Córdoba (Corporativo)", "Banco Industrial", "Banco Patagonia",
  "Banco Rioja", "Banco Bica", "Banco Dino", "Banco BACS", "Banco Entre Ríos",
  "Banco San Juan", "Banco Santa Cruz", "Banco Santa Fe", "Brubank", "Uilo", "Ualá",
  "Banco del Sol", "Naranja X", "Tarjeta Naranja", "BIBANK", "Banco de Corrientes", "Bancor", "Banco de Valores",
  "Banco Municipal", "Banco Santiago del Estero", "Servicios de Transporte", "Banco Roela",
  "Banco Piano", "Toyota Compañía Financiera", "Banco Comafi", "Banco Galicia",
  "Banco Hipotecario", "Caja de Valores", "Banco Mariva",
  "Banco Coinag", "Reba", "Banco Meridian", "Banco Columbia", "Banco Nación", "Montemar",
  "ICBC", "Gire", "Credicoop Sucrédito", "Banco Julio",
  "Crédito Regional", "Balanz", "Banco Macro", "Interbank", "Sancor Seguros",
  "Banco Comercio", "Mercedes", "redlink", "GPAT", "NAVE" , "Caja de Ahorro Panamá"
];

const Clients = () => {
  const clientCount = clientImages.length;

  // Para desktop: filas alternadas de 7 y 6 clientes (como en el primer componente)
  const desktopRows = [];
  let currentIndex = 0;
  let useLargeRow = true; // Comenzamos con fila grande (7)
  
  while (currentIndex < clientImages.length) {
    const itemsInRow = useLargeRow ? 6 : 5;
    const end = Math.min(currentIndex + itemsInRow, clientImages.length);
    desktopRows.push(clientImages.slice(currentIndex, end));
    currentIndex = end;
    useLargeRow = !useLargeRow; // Alternamos para la próxima fila
  }

  // Para móviles: creamos filas de exactamente 3 imágenes
  const mobileRows = [];
  for (let i = 0; i < clientImages.length; i += 3) {
    mobileRows.push(clientImages.slice(i, i + 3));
  }

  // Datos para los nuevos contadores
  const additionalCounters = [
    { country: "Colombia", image: uala, value: 1 },
    { country: "Costa Rica", image: coopeande, value: 1 },
    { country: "Honduras", image: bcoficohsa, value: 1 },
    { country: "México", image: uala, value: 1 },
    { country: "Nicaragua", image: bcoficohsa, value: 1 },
    {
      country: "Panamá",
      images: [mercantil, cajadeahorrospa],
      value: 2
    }
  ];

  const clientsStructuredData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Aleph Manager",
    "client": clientNames.map((name, index) => ({
      "@type": "Organization",
      "name": name,
      "image": clientImages[index]
    }))
  };

  return (
    <section 
      id="clientes" 
      className="clients-section"
      aria-labelledby="clients-heading"
    >
      {/* Datos estructurados para clientes */}
      <script type="application/ld+json">
        {JSON.stringify(clientsStructuredData)}
      </script>
      
      <div className="clients-container">
        <div className="clients-header">
          <h2 id="clients-heading" className="clients-title">
            NUESTROS CLIENTES
          </h2>
          <p className="clients-subtitle">
            Empresas que confían en nuestros servicios
          </p>
        </div>

        <div className="clients-counter-container">
          <AnimatedCounter 
            targetValue={clientCount} 
            label="Argentina" 
            delay={0.3}
            aria-label="54 clientes en Argentina"
          />
        </div>
        
        <div className="clients-static-grid desktop-version" role="list" aria-label="Lista de clientes">
          {desktopRows.map((row, rowIndex) => {
            // Calculamos el índice de inicio para esta fila
            let rowStartIndex = 0;
            for (let i = 0; i < rowIndex; i++) {
              rowStartIndex += desktopRows[i].length;
            }
            
            return (
              <div key={`desktop-row-${rowIndex}`} className="clients-static-row" role="listitem">
                {row.map((image, index) => {
                  const clientIndex = rowStartIndex + index;
                  const clientName = clientNames[clientIndex] || 'cliente';
                  return (
                    <div 
                      key={`desktop-row-${rowIndex}-${index}`} 
                      className="client-item"
                      itemScope
                      itemType="https://schema.org/Organization"
                    >
                      <img 
                        src={image} 
                        alt={`Logo de ${clientName}`}
                        className="client-logo"
                        loading="lazy"
                        itemProp="logo"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          console.error(`Error al cargar imagen: ${clientName}`);
                        }}
                      />
                      <meta itemProp="name" content={clientName} />
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>

        {/* Versión para móvil */}
        <div className="clients-static-grid mobile-version" role="list" aria-label="Lista de clientes">
          {mobileRows.map((row, rowIndex) => (
            <div key={`mobile-row-${rowIndex}`} className="clients-static-row" role="listitem">
              {row.map((image, index) => {
                const clientIndex = rowIndex * 4 + index;
                const clientName = clientNames[clientIndex] || 'cliente';
                return (
                  <div 
                    key={`mobile-row-${rowIndex}-${index}`} 
                    className="client-item"
                    itemScope
                    itemType="https://schema.org/Organization"
                  >
                    <img 
                      src={image} 
                      alt={`Logo de ${clientName}`}
                      className="client-logo"
                      loading="lazy"
                      itemProp="logo"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        console.error(`Error al cargar imagen: ${clientName}`);
                      }}
                    />
                    <meta itemProp="name" content={clientName} />
                  </div>
                );
              })}
            </div>
          ))}
        </div>
          
        {/* Sección de contadores adicionales */}
        <div 
          className="additional-counters-container"
          aria-label="Clientes internacionales"
        >
          <div className="additional-counters-grid" role="list">
            {additionalCounters.map((item, index) => (
              <div 
                key={index} 
                className="additional-counter-item"
                role="listitem"
                itemScope
                itemType="https://schema.org/Country"
              >
                <AnimatedCounter 
                  targetValue={item.value} 
                  label={item.country}
                  delay={0.3 + (index * 0.1)}
                  aria-label={`${item.value} cliente en ${item.country}`}
                />
                <div className="client-item-multiple">
                  {(item.images ? item.images : [item.image]).map((img, i) => (
                    <div
                      key={i}
                      className="client-item"
                      itemScope
                      itemType="https://schema.org/Organization"
                    >
                      <img 
                        src={img}
                        alt={`Logo de cliente en ${item.country}`}
                        className="international-client-logo"
                        loading="lazy"
                        itemProp="logo"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;