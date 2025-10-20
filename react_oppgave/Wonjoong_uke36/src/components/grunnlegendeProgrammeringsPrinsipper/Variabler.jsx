import variablerPic from '../img/variabler-1.png'
import variablerPic2 from '../img/variabler-2.png'

export default function Variabler() {




  const produktPris = 250;
  const brukerNavn = "Per";
  let antallVarer = 1;
  antallVarer = antallVarer + 1; 


  return (
    <article>

      <article>
        <section>
          <h2>Hva er variabler?</h2>
          <p>
            Tenk på en variabel som en boks du kan putte data i. Hver boks har et navn, og dette navnet hjelper deg med å huske hva som er inni. Vi bruker variabler for å lagre informasjon som tall, tekst og mer. Hvis vi ikke brukte variabler, ville koden vår bare vært en lang liste med tall og bokstaver som er vanskelig å forstå. Med variabler kan vi gi dataene et meningfullt navn, slik at vi forstår hva koden gjør.
          </p>
        </section>
        
        <section>
          <h2>Hvordan brukes det?</h2>
          <p>
            I JavaScript bruker vi to ord for å lage variabler: <code>const</code> og <code>let</code>. Vi bruker <code>const</code> for data som ikke skal endres. For eksempel, hvis du har en fast pris på et produkt, kan du lagre den i en <code>const</code>-variabel. Den verdien vil ikke endre seg senere. Vi bruker <code>let</code> for data som kan endres. Hvis du teller antall varer i en handlevogn, vil dette tallet endre seg. Ved å bruke <code>let</code>, kan vi endre verdien av variabelen senere i koden.
          </p>
        </section>

        <section>
          <h2>Hvorfor bruker vi det?</h2>
          <p>
            Variabler gjør koden vår mye smartere og mer effektiv. I stedet for å skrive den samme informasjonen flere ganger, kan vi bare skrive den én gang i en variabel. Hvis dataen endrer seg, trenger vi bare å oppdatere den på ett sted, og koden vil fortsatt fungere. Dette reduserer sjansen for feil. I tillegg gjør variabler koden lettere å lese og forstå, spesielt for andre som skal jobbe med koden din.
          </p>
        </section>

        <section>
          <h3>Eksempler</h3>
          <img src={variablerPic2} alt="Et eksempel på kode som bruker en variabel." />
          <br />
          <img src={variablerPic} alt="Et annet eksempel på en variabel." style={{ width: '350px'}}/>
        </section>
        
        <section>
          <h3>Resultat</h3>
          <p><b>Produktpris:</b> {produktPris} kr (<code>const</code>)</p>
          <p><b>Antall i handlekurv:</b> {antallVarer} (<code>let</code>)</p>
          <p><b>Bruker:</b> {brukerNavn} (<code>const</code>)</p>
        </section>
      </article>

      <footer>
        <p>
          <a 
            href="https://www.w3schools.com/js/js_variables.asp" 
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
            lær mer om variabler!
          </a>
        </p>


      </footer>

    </article>
  );
}
