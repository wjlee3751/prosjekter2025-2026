import datatyper from '../img/datatyper.png'

export default function Datatyper(){



  const tall1 = 10;
  const tall2 = 5;
  const resultat = tall1 + tall2;

  const tekst1 = "Hei";
  const tekst2 = "på deg!";
  const hilsen = tekst1 + " " + tekst2;
  
  const erOver18 = 20 > 18;

  return (

    
    <article>


    <section>
      <h2>Hva er datatyper?</h2>
      <p>
        En datatype er en måte å fortelle datamaskinen hva slags data du jobber med. Akkurat som vi har forskjellige typer matvarer som frukt, grønnsaker og kjøtt, har programmeringsspråk forskjellige datatyper for tall, tekst, og ja/nei-svar. Ved å bruke riktig datatype, forstår datamaskinen hvordan den skal behandle informasjonen.
      </p>
    </section>

      <section>
        <h2>Viktige datatyper</h2>
        <ul>
          <li>
            Tall (Number): For alle tall, både hele tall (som 10) og desimaltall (som 3.14).
          </li>
          <li>
            Streng (String): For tekst. Alt som står mellom anførselstegn, som "hei" eller "navn".
          </li>
          <li>
            Boolsk (Boolean): For enkle sann/usann-spørsmål. Resultatet er alltid enten `true` (sant) eller `false` (usant).
          </li>
        </ul>

        
      </section>

      <section>
        <h2>Hva er operatorer?</h2>
        <p>
          Operatorer er symboler som utfører handlinger på dataene dine. De er som verktøy som lar deg legge sammen tall, sette sammen tekst eller sammenligne verdier. Pluss-tegnet (+) er et eksempel på en operator.
        </p>
      </section>

      <section>
        <h3>Eksempler på Datatyper og Operatorer</h3>

        <img src={datatyper} alt="datatyper"  />

        <section>
          <h3>Tall (Number)</h3>
          <p>Her bruker vi operatoren + for å legge sammen to tall.</p>
          
          <p>Summen av {tall1} og {tall2} er {resultat}.</p>
        </section>

        <section>
          <h3>Streng (String)</h3>
          <p>Her setter vi sammen to tekstbiter med pluss-operatoren.</p>
          
          <p>Tekst: {hilsen}</p>
        </section>
        
        <section>
          <h3>Boolsk (Boolean)</h3>
          <p>Her bruker vi operatoren &gt; for å spørre om et tall er større enn et annet. Svaret er alltid enten sant eller usant.</p>
          <p>Er 20 over 18? {erOver18.toString()}</p>
        </section>
      </section>

      <footer>
        
        <p>
          <a 
            href="https://www.w3schools.com/programming/prog_data_types.php" 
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
            lær mer om datatyper!
          </a>
        </p>
      
      </footer>
    </article>
  );
}
