import { useState } from 'react'
import './App.css'



function App() {
  const [page, setPage] = useState('start')

  return (
    <>
      {page === 'start' && 
        (<>
          <div className="cardbox random-padding" >
            <img src="src/assets/potato.png" className="profile"/>
            <p className="text-thingy">sproutly</p><br></br><p>lemon<span className="cn">鲸鱼</span></p>
            <button className="start-button" onClick={() => setPage('home')}>start :)</button>
          </div>
        </>)} 
      {page === "home" && 
        (<>
          <div className="cardbox box-thingy">
            <div className="innerbox">
                <a className="padding" onClick={() => setPage('about')}>about</a>
                <a className="padding" onClick={() => setPage('contact')}>contact</a>
                <a className="padding" onClick={() => setPage('stories')}>stories</a>
                
            </div>
            <p>cheese bald bald :D</p>
          </div>
      </>)}
      {page === "about" && 
        (<>
          <div className="cardbox box-thingy">
            <div className="innerbox">
                <a className="padding" onClick={() => setPage('about')}>about</a>
                <a className="padding" onClick={() => setPage('contact')}>contact</a>
                <a className="padding" onClick={() => setPage('stories')}>stories</a>
                <input />
            </div>
            <p>about:</p>
          </div>
      </>)}
      {page === "contact" && 
        (<>
          <div className="cardbox box-thingy">
            <div className="innerbox">
                <a className="padding" onClick={() => setPage('about')}>about</a>
                <a className="padding" onClick={() => setPage('contact')}>contact</a>
                <a className="padding" onClick={() => setPage('stories')}>stories</a>
            </div>
            <p>contact</p>
          </div>
      </>)}
      {page === "stories" && 
        (<>
          <div className="cardbox box-thingy">
            <div className="innerbox">
                <a className="padding" onClick={() => setPage('about')}>about</a>
                <a className="padding" onClick={() => setPage('contact')}>contact</a>
                <a className="padding" onClick={() => setPage('stories')}>stories</a>
            </div>
            <p>stories</p>
          </div>
      </>)}
    </>      
  )
}

export default App
