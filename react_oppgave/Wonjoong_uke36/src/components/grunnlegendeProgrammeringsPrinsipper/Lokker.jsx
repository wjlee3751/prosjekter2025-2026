import lokker from '../img/lokker.png'
import roof from '../img/roof.png'

export default function Lokker(){

  const frukter = ["Eple", "Banan", "Appelsin"];
  const listItems = [];

  for (let i = 0; i < frukter.length; i++) {
    listItems.push(<li key={i}>{frukter[i]}</li>);
  }

  return (
    <article>
      <section>
        <h2>Hva er løkker?</h2>
        <p>
          Tenk på løkker som en hjelpsom assistent som kan gjøre den samme jobben om og om igjen, slik at du slipper. De er et verktøy som lar deg gjenta en del av koden din flere ganger. Dette er utrolig nyttig når du har en oppgave som skal utføres på mange ting, for eksempel å skrive ut alle elementene i en liste eller sjekke alle brukere i en database.
        </p>
        <img src={roof} alt="roof" style={{ width: '350px', height: '200px' }} />
      </section>

      <section>
        <h2>Hvordan brukes det?</h2>
        <p>
          Det finnes flere typer løkker, men de to vanligste er `for-løkken` og `while-løkken`.
        </p>
        <p>
          For-løkken bruker du når du vet nøyaktig hvor mange ganger du vil gjenta noe. Du forteller den hvor den skal starte, hvor den skal slutte, og hvordan den skal telle. Dette er perfekt for å gå gjennom en liste av ting, som fruktene i eksempelet vårt.
        </p>
        <p>
          While-løkken er litt annerledes. Den gjentar en oppgave så lenge en bestemt betingelse er sann. Den er mer fleksibel og brukes når du ikke er helt sikker på hvor mange ganger koden skal gjentas på forhånd. For eksempel kan en while-løkke fortsette å be om et passord helt til det riktige passordet er skrevet inn.
        </p>
      </section>



      <section>
        <h2>Hvorfor bruker vi det?</h2>
        <p>
          Løkker er en av de viktigste tingene i programmering fordi de sparer deg for masse arbeid. Uten løkker måtte du ha skrevet den samme koden om og om igjen. Med løkker blir koden din kortere, mer effektiv og mye enklere å vedlikeholde. Hvis du trenger å endre noe, trenger du bare å gjøre det på ett sted, ikke på hundrevis.
        </p>
      </section>
      
      <section>
        <h3>Eksempel på en for-løkke</h3>
        <p>
          I dette eksempelet bruker vi en for-løkke for å gå gjennom en liste med frukter. Koden går gjennom listen en etter én, og lager en ny linje for hver frukt den finner.
        </p>
        <img src={lokker} alt="lokker kode" style={{ width: '350px'}} />
        <ul>
          {listItems}
        </ul>
      </section>

      <footer>
        <p>
          <a
            href="https://www.w3schools.com/js/js_loop_for.asp"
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
            lær mer om løkker!
          </a>
        </p>
      </footer>
    </article>
  );
}
