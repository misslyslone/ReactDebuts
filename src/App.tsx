
import './App.css'

function App() {
  

  return (
    <>
    <div className="navbar">
      <nav>
        <a href="#"><strong>EDGECUT</strong></a>
        <div className="navi">
          <a href="#" className="navigation">HOME</a>
          <a href="#" className="navigation">ABOUT</a>
          <a href="#" className="navigation">FURNITURES</a>
          <a href="#" className="navigation">BLOG</a>
          <a href="#" className="navigation">CONTACT US</a>
        </div>
        <a href="#" className="btn">LOGIN</a>
      </nav>
    </div>
    <section>
      <div className="container">
        <h1>FOR ALL YOUR FURNITURE NEEDS</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Minus quidem maiores perspiciatis,illo maxime Voluptatem a itaque suscipit.</p>
        <div className="bouton">
          <a href="#" className="bout">Contact Us</a>
          <a href="#" className="bouto">About Us</a>
        </div>
        
      </div>
      <div className="content">
        <img src="../public/about.png" alt="Furniture" />
      </div>
    </section> 

    <div className="fournitures">
      <h1>OURS FURNITURES</h1>
      <div className="casels">
        <div className="casse">
          <div className="case">
           <img src="../public/f1.png"></img>
           <p>BROWN CHAIR DESIGN $100.00     BUY NOW</p>
          </div>
          <div className="case">
            <img src="../public/f2.png"></img>
            <p>DOUBLE BED DESIGN $200.00     BUY NOW</p>
          </div>
          <div className="case">
            <img src="../public/f3.png"></img>
            <p>HOUSE CHAIR DESIGN $200.00     BUY NOW</p>
          </div>
        </div>

        <div className="casse">
          <div className="case">
            <img src="../public/f4.png"></img>
            <p>BROWN TABLE DESIGN $100.00     BUY NOW</p>
          </div>
          <div className="case">
            <img src="../public/f5.png"></img>
            <p>BLUE CHAIR DESIGN $200.00     BUY NOW</p>
          </div>
          <div className="case">
            <img src="../public/f6.png"></img>
            <p>BROWN TABLE DESIGN $200.00     BUY NOW</p>
          </div>
        </div>
      
      </div>
    </div>
    </>   
  )

}

export default App
