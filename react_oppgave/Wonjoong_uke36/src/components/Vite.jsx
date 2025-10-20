import vitePic from './img/vite.jpg';


export default function Vite() {
    return (
        <article>
            <img src={vitePic} alt="Vite-logo" style={{ width: '300px', height: '150px' }} />
            
            <section>
                <h2>Hva er Vite?</h2>
                <p>
                    Vite er et moderne verktøy som brukes til å bygge webprosjekter. I bunn og grunn er det en veldig rask "bygger" som tar koden din (som React, Vue, eller vanlig JavaScript) og forbereder den for nettleseren. Målet er å gjøre utviklingsprosessen mye mer effektiv enn eldre verktøy som Webpack. Vite er designet for å gi deg en lynrask start og oppdatere koden din på et øyeblikk.
                </p>
            </section>
            
            <section>
                <h2>Hvordan brukes det?</h2>
                <p>
                    Vite bruker en smart og ny måte som kalles "Native ES-Moduler". I stedet for å samle all koden din i én stor fil, sender Vite koden direkte til nettleseren. Dette gjør at utviklingsserveren kan starte nesten umiddelbart, noe som betyr at du ikke trenger å vente på at all koden skal "pakkes" før du kan starte. Dette sparer utrolig mye tid, spesielt i store prosjekter. I tillegg bruker Vite noe som kalles "Hot Module Replacement" (HMR). Når du lagrer en endring i koden din, oppdaterer Vite kun den ene delen av siden som ble endret, i stedet for å laste hele siden på nytt. Du ser endringen med en gang, uten forsinkelse.
                </p>
            </section>
            
            <section>
                <h2>Hvorfor skal du bruke Vite?</h2>
                <ul>
                    <li>
                        Lynrask oppstart: Vite starter en lokal server på et blunk, så du kan starte med kodingen nesten med en gang du lager prosjektet.
                    </li>
                    <li>
                        Raske oppdateringer: Takket være HMR ser du endringene dine med en gang du lagrer. Dette gir en superjevn og rask utviklingsopplevelse.
                    </li>
                    <li>
                        Enkel i bruk: Vite er mye enklere å sette opp og konfigurere enn mange eldre verktøy. Det er perfekt for både nye utviklere og de som har lang erfaring.
                    </li>
                    <li>
                        Fremtidssikret: Siden Vite bruker native ES-moduler som er en del av standarden i moderne nettlesere, forbereder det deg på hvordan webutvikling vil fungere i fremtiden.
                    </li>
                </ul>
            </section>

            <footer>
                <a 
                    href="https://vite.dev/guide/" 
                    target="_blank" 
                    style={{
                        display: 'inline-block',
                        marginTop: '50px',
                        padding: '10px 20px',
                        backgroundColor: '#fbd84bff',
                        color: 'black',
                        textDecoration: 'none',
                        borderRadius: '5px',
                    }}
                >
                    lær mer om vite!
                </a>
            </footer>
        </article>
    );
}
