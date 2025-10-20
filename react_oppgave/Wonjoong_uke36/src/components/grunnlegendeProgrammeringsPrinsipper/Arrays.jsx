import array from '../img/array.png'

export default function Arrays() {
  const frukter = ["eple", "banan", "appelsin", "pære"];
  const førsteFrukt = frukter[0];
  const sisteFrukt = frukter[frukter.length - 1];

  return (
    <article>
      <section>
        <h2>Hva er arrays?</h2>
        <p>
          En array er som en spesiell boks som kan holde mange ting på én gang. I stedet for å ha en egen boks for hver eneste ting, kan du putte dem alle sammen i en array. Det er som å ha en handlekurv der du samler alle varene du skal kjøpe. Arrays er veldig nyttige for å holde orden på lister med informasjon, som en liste med navn, tall eller frukter.
        </p>
        <img src={array} alt="array pic" style={{ width: '350px' }}/>
      </section>
      
      <section>
        <h2>Hvordan brukes det?</h2>
        <p>
          Hver ting i en array har et eget nummer som kalles en indeks. Disse indeksene starter alltid på null, ikke en. Den første tingen har indeks 0, den andre har indeks 1, og så videre. For å finne en spesiell ting i arrayen, bruker du bare indeksen. For eksempel, for å finne den første tingen, bruker du indeksen 0.
        </p>
        <pre>
        <code>
          {`// Slik lager du en array
          const biler = ["Volvo", "Saab", "Honda"];

          // Slik finner du elementer i arrayen
          let førsteBil = biler[0]; // "Volvo"
          let tredjeBil = biler[2]; // "Honda"`}
        </code>
        </pre>
      </section>



      <section>
        <h2>Hvorfor bruker vi det?</h2>
        <p>
          Arrays er viktig fordi de gjør det enkelt å jobbe med store mengder data. Når du har en liste med ting, som for eksempel fruktene våre, kan du bruke arrays til å gjøre jobben mye raskere. Du kan enkelt legge til nye ting, fjerne ting du ikke trenger, eller gå gjennom hele listen for å se på alle tingene. Dette sparer deg for mye tid og gjør koden din smartere og lettere å lese.
        </p>
      </section>
      
      <section>

        <h3>Eksempel på en array</h3>
        <p>
          Her er fruktene vi har samlet i arrayen vår: {frukter.join(", ")}.
        </p>
        <ul>
          <li>Den første frukten i listen er: {førsteFrukt}</li>

          <li>Den siste frukten i listen er: {sisteFrukt}</li>
        </ul>
      </section>

      <footer>
      <p>
        <a 
          href="https://www.w3schools.com/js/js_arrays.asp" 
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
          lær mer om arrays!
        </a>
      </p>
      </footer>
    </article>
  );
}