import kontrollflyt from '../img/kontrollflyt.png'
import ifElse from '../img/ifElse.png'
export default function Kontrollflyt(){

  const alder = 20;
  const harPenger = true;
  let resultat = "";
  let kaffeMelding = "";
  
  if (alder >= 18) {
    resultat = "Du er gammel nok til å stemme.";
  } else {
    resultat = "Du er ikke gammel nok til å stemme enda.";
  }



  if (harPenger) {
    kaffeMelding = "Du kan kjøpe kaffe.";
  } else {
    kaffeMelding = "Du har ikke nok penger.";
  }
  
  return (
    <article>


      <section>
        <h2>Hva er Kontrollflyt?</h2>
        <p>
          Kontrollflyt er som å gi koden din en hjerne. Det handler om å bestemme hvilken rekkefølge koden skal kjøre i basert på ulike forhold. I stedet for at koden bare følger en rett linje, kan den ta avgjørelser, hoppe over deler, eller til og med gjenta ting. Dette gjør koden din smartere og mer fleksibel. Tenk på det som en GPS: den velger den beste ruten avhengig av trafikk, veiarbeid og andre forhold.
        </p>
        <img src={ifElse} alt="if and else pic" style={{ width: '350px', height: '200px' }} />
      </section>

      <section>
        <h2>Hvordan brukes det?</h2>
        <p>
          En av de vanligste måtene å bruke kontrollflyt på er med `if-else`-setninger. Denne strukturen lar koden din stille et spørsmål, og deretter utføre ulike oppgaver basert på svaret. For eksempel, kan du spørre: "Hvis alderen er over 18, vis denne meldingen. Ellers, vis en annen melding."
        </p>
        <pre>
          <code>
          {`if (alder >= 18) {
            // Kjør denne koden hvis svaret er sant
          } else {
            // Kjør denne koden hvis svaret er usant
          }`}
          </code>
        </pre>
      </section>

      <section>
        <h2>Hvorfor bruker vi det?</h2>
        <p>
          Kontrollflyt er helt nødvendig for å lage kode som kan tilpasse seg ulike situasjoner. Uten det, ville koden din bare kunne gjøre én ting. Med kontrollflyt kan du lage enkle valg som å logge inn på en nettside, eller mer komplekse systemer som en spillkarakter som reagerer på det som skjer rundt den. Dette er grunnlaget for alle applikasjoner som krever beslutninger.
        </p>
      </section>

      <section>
        <h3>Eksempel på if-else</h3>
        <p>Her sjekker vi en brukers alder og penger for å gi riktig resultat. Koden tar to avgjørelser basert på variablene vi har satt.</p>
        
        
        <img src={kontrollflyt} alt="kontrollflyt"  />
        <p><b>Din alder:</b> {alder}</p>
        <p><b>Resultat:</b> {resultat}</p>
        <p><b>Kaffe:</b> {kaffeMelding}</p>
      </section>
      
      <footer>
        <p>
          <a
            href="https://www.w3schools.com/js/js_if_else.asp"
            target="_blank"
            style={{
              display: 'inline-block',
              marginTop: '50px',
              padding: '10px 20px',
              backgroundColor: '#52fe02ff',
              color: 'black',
              textDecoration: 'none',
              borderRadius: '5px',
            }}
          >
            lær mer om kontrollflyt!
          </a>
        </p>
      </footer>

    </article>
  );
}