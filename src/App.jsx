import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

export default function App() {
  return (
    <div className="splash">
      <div className="overlay">
        <h1 className="title"></h1>

        <p className="comingSoon">COMING SOON</p>

        <p className="subtitle">
          A modern shopping experience designed for easy browsing.
        </p>
        <button className="notifyBtn">Notify Me</button>
      </div>
    </div>
  );
}