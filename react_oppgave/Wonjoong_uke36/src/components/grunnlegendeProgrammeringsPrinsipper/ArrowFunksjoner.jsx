import arrow from '../img/arrow.png'
import arrowEx from '../img/arrowEx.png'

export default function ArrowFunksjoner(){
    
    
    
    function leggSammen(tall1, tall2) {
    return tall1 + tall2;
    }
  
    const trekkFra = (tall1, tall2) => {
    return tall1 - tall2;
    };

  const leggSammenResultat = leggSammen(10, 5);
  const trekkFraResultat = trekkFra(10, 5);

    return(


        <article>

        <section>
        <h2>Hva er pilfunksjoner?</h2>
        <p>
          En pilfunksjon er en ny og kortere måte å skrive funksjoner på i JavaScript. De ble lagt til for å gjøre koden enklere og mer moderne. De gjør akkurat det samme som vanlige funksjoner, men med litt annerledes skrivemåte. Du vil ofte se dem i moderne JavaScript-kode.
        </p>
        <img src={arrow} alt="arrow pic"  />
      </section>



         <section>
        <h2>Hvordan brukes det?</h2>
        <p>
          En pilfunksjon kjennetegnes av en pil. I stedet for å skrive `function` og gi funksjonen et navn på den gamle måten, bruker du `const` eller `let` for å lage en variabel som holder funksjonen. Hvis funksjonen bare har én linje som returnerer en verdi, kan du til og med gjøre koden enda kortere ved å fjerne klammeparentesene (`{}`) og `return`-ordet.
        </p>
        <pre>
        <code>
        {`// En vanlig funksjon
        function hilsen(navn) {
        return "Hei, " + navn;
        }

        // Samme funksjon skrevet som en pilfunksjon
        const hilsen = (navn) => "Hei, " + navn;`}
        </code>
        </pre>
      </section>


        
        <section>
        <h2>Hvorfor bruker vi det?</h2>
        <p>
          Pilfunksjoner er veldig populære fordi de gjør koden mer kompakt og lettere å lese. De er spesielt nyttige når du jobber med funksjoner som skal brukes inni andre funksjoner. Koden blir kortere og ser penere ut. Selv om de ser litt annerledes ut, er hovedmålet det samme som for vanlige funksjoner: å gjøre koden din gjenbrukbar og mer effektiv.
        </p>
      </section>

      <section>
        <h3>Eksempel på pilfunksjoner</h3>
        <p>
          Her er et enkelt eksempel som viser en vanlig funksjon og en pilfunksjon som gjør det samme:
        </p>
        <img src={arrowEx} alt="arrowEx pic" style={{ width: '350px'}} />
        <ul>
          <li>Resultatet av `leggSammen(10, 5)` (vanlig funksjon): {leggSammenResultat}</li>
          <li>Resultatet av `trekkFra(10, 5)` (pilfunksjon): {trekkFraResultat}</li>
        </ul>
      </section>
      
      <footer>
        <p>
          <a
            href="https://www.w3schools.com/js/js_arrow_function.asp"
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
            lær mer om pilfunksjoner!
          </a>
        </p>
      </footer>
        </article>
    )
}




      

     
