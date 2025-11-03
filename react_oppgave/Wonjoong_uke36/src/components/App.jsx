
import { useState } from 'react'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import './App.css'
import NoPage from './noPage'
import Home from './Home'
import About from './About'
import React from './React'
import Vite from './Vite'
import Http from './Http'
import Node from './Node'
import Api from './Api'


import Arrays from './grunnlegendeProgrammeringsPrinsipper/Arrays'
import Variabler from './grunnlegendeProgrammeringsPrinsipper/Variabler'
import ArrowFunksjoner from './grunnlegendeProgrammeringsPrinsipper/ArrowFunksjoner'
import Datatyper from './grunnlegendeProgrammeringsPrinsipper/Datatyper'
import Funksjoner from './grunnlegendeProgrammeringsPrinsipper/Funksjoner'
import Kontrollflyt from './grunnlegendeProgrammeringsPrinsipper/Kontrollflyt'
import Lokker from './grunnlegendeProgrammeringsPrinsipper/Lokker'
import Objekter from './grunnlegendeProgrammeringsPrinsipper/Objekter'



function App() {
  return (
    <BrowserRouter>

    <div className='header'>
      <nav>
        <ul>
          <div className='logo'>
          <li><Link className='link home' to="/"> Home </Link></li>
          </div>
          <div className='aboutMe'>
          <li><Link className='link button' to="/about"> About me </Link></li>
          </div>
        </ul>
      </nav>
    </div >

    <div className="nav">
      <ul>
   
        <li><Link className='link button' to="/api">Api</Link></li>
        <li><Link className='link button' to="/variabler">Variabler</Link></li>
        <li><Link className='link button' to="/datatyper">Datatyper</Link></li>
        <li><Link className='link button' to="/kontrollflyt">Kontrollflyt</Link></li>
        <li><Link className='link button' to="/lokker">Løkker</Link></li>
        <li><Link className='link button' to="/funksjoner">Funksjoner</Link></li>
        <li><Link className='link button' to="/arrays">Arrays</Link></li>
        <li><Link className='link button' to="/objekter">Objekter</Link></li>
        <li><Link className='link button' to="/arrow-funksjoner">Arrow Funksjoner</Link></li>
        <li><Link className='link button' to="/react"> React </Link></li>
        <li><Link className='link button' to="/vite"> Vite </Link></li>
        <li><Link className='link button' to="/node"> Node </Link></li>
        <li><Link className='link button' to="/http"> Http </Link></li>
      </ul>
    </div>
    
    <div className="article">
      <Routes>
        
 
        <Route path="/" element={<Home/>}/>


        <Route path="/api" element={<Api />} />
        <Route path="/variabler" element={<Variabler />} />
        <Route path="/datatyper" element={<Datatyper />} />
        <Route path="/kontrollflyt" element={<Kontrollflyt />} />
        <Route path="/lokker" element={<Lokker />} />
        <Route path="/funksjoner" element={<Funksjoner />} />
        <Route path="/arrays" element={<Arrays />} />
        <Route path="/objekter" element={<Objekter />} />
        <Route path="/arrow-funksjoner" element={<ArrowFunksjoner />} />
        
        <Route path="/about" element={<About/>}/>
        <Route path="/react" element={<React/>}/>
        <Route path="/vite" element={<Vite/>}/>
        <Route path="/node" element={<Node/>}/>
        <Route path="/http" element={<Http/>}/>
        <Route path='*' element={<NoPage></NoPage>}/>
      </Routes>
    </div>




    <div className="footer">
      <p>Copyright © 2025 Lee</p>
    </div>

    </BrowserRouter>
  )
}

export default App