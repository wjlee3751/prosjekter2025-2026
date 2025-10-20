import http from './img/http.png';

export default function Http() {
    return (
        <article>
            <img src={http} alt="http" style={{ width: '300px', height: '150px' }}/>
            <section>
                <h2>Hva er HTTP?</h2>
                <p>
                    HTTP (Hypertext Transfer Protocol) er som språket nettleseren din og en webserver bruker for å snakke sammen. Når du skriver inn en nettadresse, sender nettleseren din en forespørsel til serveren, og serveren sender nettsiden tilbake. Tenk på det som en samtale med veldig strenge regler: HTTP setter reglene for hvordan all denne informasjonen blir sendt mellom dem, slik at alt går som det skal.
                </p>
            </section>

            <section>
                <h2>Hva er HTTPS?</h2>
                <p>
                    HTTPS (Hypertext Transfer Protocol Secure) er en tryggere utgave av HTTP. Den største forskjellen er at HTTPS krypterer all data som blir sendt. Når du for eksempel taster inn et passord eller kredittkortinformasjon, sørger HTTPS for at informasjonen blir en hemmelig kode som ingen andre kan lese. For at en nettside skal kunne bruke HTTPS, må den ha et SSL/TLS-sertifikat. Dette sertifikatet er et bevis på at nettsiden er ekte og at informasjonen din er trygg.
                </p>
            </section>

            <section>
                <h2>Hvordan fungerer det?</h2>
                <p>
                    Når du kobler deg til en nettside med HTTPS, skjer det en slags «håndtrykk» eller en hemmelig avtale mellom nettleseren din og serveren. Først viser serveren frem sitt SSL/TLS-sertifikat for å vise at den er den den sier den er. Nettleseren din sjekker sertifikatet for å være sikker på at det er ekte. Når alt er godkjent, lager de en spesiell krypteringsnøkkel som bare de to kan bruke. Alt du sender fra nå av, som passord og annen info, blir en hemmelig kode som ingen andre kan lese.
                </p>
            </section>

            <footer>
                <a 
                    href="https://www.w3schools.com/whatis/whatis_http.asp" 
                    target="_blank" 
                    style={{
                        display: 'inline-block',
                        marginTop: '50px',
                        padding: '10px 20px',
                        backgroundColor: '#521f1fff',
                        color: 'white',
                        textDecoration: 'none',
                        borderRadius: '5px',
                    }}
                >
                    lær mer om HTTP og HTTPS!
                </a>
            </footer>
        </article>
    );
}