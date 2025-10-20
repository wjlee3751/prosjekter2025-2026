import nodePic from './img/nodePic.png';


export default function Node() {
    return (
        <article>
            <img src={nodePic} alt="Node.js logo" style={{ width: '300px', height: '150px' }} />
            
            <section>
                <h2>Hva er Node.js?</h2>
                <p>
                    Før i tiden var JavaScript et programmeringsspråk som kun kunne brukes inne i nettleseren for å gjøre nettsider interaktive. Men så kom Node.js, et verktøy som lar deg kjøre JavaScript på datamaskinen din, utenfor nettleseren. Dette åpnet en helt ny verden. Med Node.js kan du nå bruke JavaScript til å lage servere, verktøy og andre typer programmer, og det er blitt en viktig del av moderne webutvikling.
                </p>
            </section>
            
            <section>
                <h2>Hvordan fungerer det?</h2>
                <p>
                    Det som gjør Node.js så spesielt, er måten det håndterer oppgaver på. Det er ikke-blokkerende, noe som betyr at det ikke venter på at én oppgave skal bli ferdig før det begynner på neste. Tenk deg at du har en lang handleliste. I stedet for å plukke én vare, gå til kassen, betale, og deretter starte på neste vare, plukker Node.js alle varene fra hyllene samtidig. Når hver vare er klar, sier den ifra, og Node.js tar seg av den. Dette gjør at Node.js kan håndtere mange oppgaver på en gang uten å bli tregt. Dette er perfekt for nettsider som har mange brukere som gjør forskjellige ting samtidig.
                </p>
            </section>
            
            <section>
                <h2>Hvorfor bruker vi det?</h2>
                <p>
                    Vi bruker Node.js av flere grunner:
                </p>
                <ul>
                    <li>
                        Ett språk for alt: Det lar deg bruke samme språk, JavaScript, til både frontend (det du ser på nettsiden) og backend (serveren som jobber i bakgrunnen). Dette gjør det mye enklere å utvikle fullstendige applikasjoner.
                    </li>
                    <li>
                        Høy ytelse: Siden det er ikke-blokkerende, er Node.js veldig raskt og kan håndtere mange forespørsler samtidig, noe som er avgjørende for nettsider med mye trafikk.
                    </li>
                    <li>
                        Stort økosystem: Node.js har et stort bibliotek med ferdige verktøy og koder som kalles npm (Node Package Manager). Dette betyr at du ikke trenger å bygge alt fra bunnen av. Du kan enkelt installere og bruke ferdige løsninger for nesten ethvert problem.
                    </li>
                </ul>
            </section>

            <footer>
                <a 
                    href="https://www.w3schools.com/nodejs/" 
                    target="_blank" 
                    style={{
                        display: 'inline-block',
                        marginTop: '50px',
                        padding: '10px 20px',
                        backgroundColor: '#b8fca2ff',
                        color: 'black',
                        textDecoration: 'none',
                        borderRadius: '5px',
                    }}
                >
                    lær mer om Node.js!
                </a>
            </footer>
        </article>
    );
}
