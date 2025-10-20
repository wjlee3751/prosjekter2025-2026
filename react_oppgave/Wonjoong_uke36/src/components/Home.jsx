import { useState } from 'react'

import { Link } from 'react-router-dom'
import forTobi from './img/forTobi.jpg'

function Home(){



    return(

        <section>

        <h1>homepage</h1>
        
        <h3>Til Tobias,</h3>
        <p>
        Hvis det er noe jeg kan gjøre bedre på denne oppgaven, eller noe du syns kunne vært gjort annerledes, setter jeg veldig pris på om du gir meg tilbakemelding 
        takk for at du alltid holder undervisning for oss 

        </p>

        <p>Hilsen Lee</p>
        <img src={forTobi} alt="pic for tobi" style={{ width: '350px' }} />
        
        
        </section>
    )

}


export default Home