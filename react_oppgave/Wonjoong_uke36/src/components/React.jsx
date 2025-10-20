import react from './img/react.svg';

export default function ReactPage() {
    return (
        <article>
            <img src={react} alt="React logo" style={{ width: '150px', height: '150px' }} />
            
            <header>
                <h2>Hva er React?</h2>
                <p>
                    React er et JavaScript-bibliotek som brukes for å bygge brukergrensesnitt (UI) til nettsider. Det ble laget av Facebook for å gjøre det enklere å lage store og komplekse nettsider. I stedet for å bygge hele siden som ett stort stykke, lar React deg dele alt opp i mindre deler som kalles **komponenter**. Tenk på dem som byggeklosser du kan sette sammen for å lage nettsiden din.
                </p>
            </header>

            <section>
                <h2>Hvordan brukes det?</h2>
                <p>
                    Grunnideen i React er å lage nettsider med komponenter. Du kan lage separate komponenter for ting som en navigasjonsbar, en knapp eller et bildekort. Det fine med dette er at du kan bruke disse komponentene om og om igjen på forskjellige steder i applikasjonen din. Det sparer deg for mye tid og gjør koden din ryddigere.
                </p>
                <p>
                    React bruker også noe som heter **Virtual DOM (Virtual Document Object Model)**. Dette er som en "kopi" av nettsiden som bare finnes i minnet. Når noe endrer seg på siden din, for eksempel en ny kommentar i et kommentarfelt, oppdaterer React først Virtual DOM. Deretter sammenligner den den virtuelle kopien med den ekte nettsiden og endrer bare de delene som faktisk er annerledes. Dette gjør at nettsiden din oppdateres veldig raskt og effektivt, noe som gir en bedre opplevelse for brukerne.
                </p>
            </section>
            
            <section>
                <h2>Hvorfor skal du bruke React?</h2>
                <ul>
                    <li>
                        **Gjenbrukbare deler:** Du kan bruke komponenter du har laget flere ganger, noe som gjør utviklingen mye raskere.
                    </li>
                    <li>
                        **Raske oppdateringer:** Takket være Virtual DOM, oppdateres nettsiden raskere, som igjen gir brukerne en bedre opplevelse.
                    </li>
                    <li>
                        **Stort fellesskap:** React har et veldig stort fellesskap av utviklere. Det betyr at det er lett å finne hjelp, og det finnes mange gode læringsressurser på nettet.
                    </li>
                </ul>
            </section>

            <footer>
                <a 
                    href="https://react.dev/learn" 
                    target="_blank" 
                    style={{
                        display: 'inline-block',
                        marginTop: '50px',
                        padding: '10px 20px',
                        backgroundColor: '#55bcf7ff',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px',
                    }}
                >
                    lær mer om react!
                </a>
            </footer>
        </article>
    );
}
