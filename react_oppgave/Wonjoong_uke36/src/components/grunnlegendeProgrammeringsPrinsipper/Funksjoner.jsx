import funksjoner from '../img/funksjoner.png'
import functionPic from '../img/function.png'


function leggSammen(tall1, tall2) {
  return tall1 + tall2;
}

export default function Funksjoner() {

  
  const sum1 = leggSammen(10, 5);
  const sum2 = leggSammen(20, 15);
  
  return (
    <article>

      <section>
        
        <h2>Hva er funksjoner?</h2>
        <p>
          En funksjon er som en liten, gjenbrukbar maskin i koden din. Den tar inn informasjon, gjør noe med den, og gir deg et resultat tilbake. Tenk deg at du har en jobb som du må gjøre flere ganger, som for eksempel å legge sammen to tall. I stedet for å skrive den samme koden hver gang, kan du lage en funksjon én gang og bruke den så ofte du vil.
        </p>
        <img src={functionPic} alt="funksjoner pic" style={{ width: '350px'}} />
      </section>

      <section>
        <h2>Hvordan brukes det?</h2>
        <p>
          Du lager en funksjon ved å gi den et navn og fortelle den hvilken jobb den skal gjøre. Når du trenger å bruke funksjonen, kaller du den ved navn og sender inn dataen den trenger. Funksjoner gjør at du kan unngå å skrive den samme koden flere ganger. I eksempelet vårt er `leggSammen` en funksjon som tar to tall og gir deg summen.
        </p>
        <pre>
          <code>
            {`function leggSammen(tall1, tall2) {
              return tall1 + tall2;
            }
let resultat = leggSammen(5, 3); // resultat blir 8`}
          </code>
        </pre>
      </section>
      


      <section>
        <h2>Hvorfor bruker vi det?</h2>
        <p>
          Funksjoner er helt avgjørende for å skrive god kode. De gjør koden din mye ryddigere, lettere å lese og enklere å vedlikeholde. Hvis du trenger å gjøre en endring, for eksempel hvordan du regner ut en sum, trenger du bare å endre koden på ett sted: i selve funksjonen. Dette sparer deg for mye tid og hindrer at du gjør feil.
        </p>
      </section>
      
      <section>
        <h3>Eksempel på en funksjon</h3>
        <p>
          Her er et eksempel på hvordan funksjonen vår for å legge sammen tall fungerer i praksis:
        </p>
        <img src={funksjoner} alt="funksjoner pic" style={{ width: '350px'}} />
        <ul>
          <li>Summen av 10 og 5 er: {sum1}</li>
          <li>Summen av 20 og 15 er: {sum2}</li>
        </ul>
      </section>
      
      <footer>
        <p>
          <a
            href="https://www.w3schools.com/js/js_functions.asp"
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
            lær mer om funksjoner!
          </a>
        </p>
      </footer>
    </article>
  );
}