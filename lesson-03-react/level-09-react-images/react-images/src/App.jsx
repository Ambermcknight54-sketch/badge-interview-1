// import { useState } from 'react'
import spaceGallery1 from "./assets/image1.jpg";
import spaceGallery2 from "./assets/image2.png";
import spaceGallery3 from "./assets/image3.jpeg";

function App() {
  return (
    <main>
      <header>
        {/* 9. Set the h1 title */}
        <h1>React Images</h1>

        {/* 10. Description of how to manage local image streams in your own words */}
        <p>
          To show local pictures in React, you import each image file at the top
          of your code and give it a name. Then, you just place that name inside
          curly braces right where the image source goes.
        </p>
      </header>

      {/* 11 & 14. Image elements utilizing your asset variables inside curly braces */}
      <div className="image-track">
        <img src={spaceGallery1} alt="pic1" />
        <img src={spaceGallery2} alt="pic2" />
        <img src={spaceGallery3} alt="pic3" />
      </div>
    </main>
  );
}

export default App;
