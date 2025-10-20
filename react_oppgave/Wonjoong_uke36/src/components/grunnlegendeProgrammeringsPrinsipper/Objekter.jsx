import abjekter from '../img/abjekter.png'



const person = {
  navn: "Ola",
  alder: 30,
  by: "Oslo"
};

export default function Objekter() {



  const personNavn = person.navn;
  const personAlder = person.alder;
  const personBy = person.by;


  return (
    <article>
      <section>
        <h2>Hva er objekter?</h2>
        <p>
          Et objekt er en samling av informasjon som hører sammen. Tenk på det som en digital mappe som holder styr på ulike fakta om én ting, for eksempel en person, en bil eller en frukt. I stedet for å ha mange separate variabler, samler et objekt all informasjonen på ett sted. Dette gjør det mye enklere å organisere og finne tilbake til dataene dine.
        </p>
      </section>


      <section>
        <h2>Hvordan brukes det?</h2>
        <p>
          Et objekt består av nøkkel-verdi-par. Nøkkelen er som et navn på informasjonen (for eksempel "navn"), og verdien er selve informasjonen (for eksempel "Ola"). For å finne en spesiell verdi i objektet, bruker du bare navnet på nøkkelen. Dette er en veldig oversiktlig måte å jobbe med data på.
        </p>
        <pre>
          <code>
            {`// Slik lager du et objekt for en bil
            const bil = {
              merke: "Toyota",
              modell: "Corolla",
              år: 2020
            };

            // Slik finner du informasjon i objektet
            let bilModell = bil.modell; // "Corolla"
            let bilÅr = bil.år;       // 2020`}
          </code>
        </pre>
      </section>


      <section>
        <h2>Hvorfor bruker vi det?</h2>
        <p>
          Objekter hjelper oss med å skrive kode som er ryddig, lett å forstå og enkel å organisere**. Når data er samlet i et objekt, kan du enkelt se hvordan de henger sammen. I stedet for å ha mange separate variabler, kan du ha ett enkelt `person`-objekt som inneholder alt. Dette gjør koden din mer kompakt og enklere å jobbe med, spesielt i store prosjekter. Det sparer deg for tid og reduserer sjansen for feil.
        </p>
      </section>

      <section>
        <h3>Eksempel på et objekt</h3>
        <p>Her ser du hvordan informasjonen fra `person`-objektet blir brukt:</p>
        <img src={abjekter} alt="objekter pic" style={{ width: '350px'}} />
        <ul>
          <li>Personen heter: {personNavn}</li>
          <li>Personen er: {personAlder} år gammel</li>
          <li>Personen bor i: {personBy}</li>
        </ul>
      </section>


      <footer>
        <p>
          <a
            href="https://www.w3schools.com/js/js_objects.asp"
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
            lær mer om objekter!
          </a>
        </p>
      </footer>
    </article>
  );
}