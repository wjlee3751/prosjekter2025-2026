
import myPic from './img/myPic.jpeg'
export default function About(){


    return(
        <article>
            
        <img src={myPic} alt="myPic" style={{ width: '200px', height: '200px' }} />
        <h2>About me</h2>
        <p>Jeg heter Lee og er 19 år. Jeg går på Drømtorp videregående skole, hvor jeg studerer IT. Jeg er interessert i driftsstøtte og utvikling. På fritiden liker jeg å utfordre meg selv med å teste sikkerhetshull på overthewire. Jeg er veldig motivert til å følge med på den raske utviklingen innen IT, og jeg lærer hele tiden nye ting. 
        </p>


        <footer>

            <h2>kontakt</h2>
            <p>email: won9215j@gmail.com</p>
            <p>telefon: 92157391</p>
        </footer>
       
        </article>


    )
}