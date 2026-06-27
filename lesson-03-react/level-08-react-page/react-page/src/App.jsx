// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
function App() {
  return (
    <main>
      <header>
        <h1>Deep Space Explorer Print Set</h1>
        <p>
          Decorate your workspace with a premium print collection capturing the
          raw majesty of deep space.
        </p>
      </header>

      {/* Container wrapper for the product images */}
      <div className="product-gallery">
        <img
          src="https://science.nasa.gov/wp-content/uploads/2023/09/pia23865-2.jpg"
          alt=" Martian landscape surface panoramic view"
        />
        <img
          src="https://science.nasa.gov/wp-content/uploads/2023/09/stsci-01f3n9k6pr8b5y9cz2qd7asqpt-1.png"
          alt="Deep space gas clouds and stars"
        />
        <img
          src="https://science.nasa.gov/wp-content/uploads/2023/09/crab-lg.jpeg"
          alt="supernova"
        />
      </div>
    </main>
  );
}

export default App;
