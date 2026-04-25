import one from "../assets/images/one.jpeg"
import two from "../assets/images/two.jpeg"
import three from "../assets/images/three.jpeg"
import four from "../assets/images/four.jpeg"
import five from "../assets/images/five.jpeg"
import six from "../assets/images/six.jpeg"
import seven from "../assets/images/seven.jpeg"
import eight from "../assets/images/eight.jpeg"



// Product

function Product()
{
  return(

    <div className="product">
      
      
      <div className="box">
        
        <img src={one} alt="one"></img>
        <h2 className="heading">Tokyo Tower</h2>
        <p className="para">A striking red-and-white tower symbolizing Japan’s modern skyline.</p>
          
      </div>

      <div className="box">
        <img src={two} alt="two"></img>
        <h2 className="heading">Maldives Beach</h2>
        <p className="para">Crystal-clear waters and white sands create a perfect tropical paradise.</p>
      </div>

      <div className="box">
        <img src={three} alt="three"></img>
        <h2 className="heading">Colosseum</h2>
        <p className="para">An ancient Roman arena that once hosted grand gladiator battles.</p>
      </div>

      <div className="box">
        <img src={four} alt="four"></img>
        <h2 className="heading" >Great wall of China</h2>
        
        <p className="para">A wall stretching across mountains, built for defense and legacy.</p>
      </div>

      <div className="box">
        <img src={five} alt="five"></img>
        <h2 className="heading">Eiffel Tower</h2>
        <p className="para">An iconic iron tower representing the romance of Paris.</p>
      </div>

      <div className="box">
        <img src={six} alt="six"></img>
        <h2 className="heading">Taj Mahal</h2>
        <p className="para">A timeless symbol of love built in white marble.</p>
      </div>

      <div className="box">
        <img src={seven} alt="seven"></img>
        <h2 className="heading">Statue of Liberty</h2>
        <p className="para">A powerful symbol of freedom and hope welcoming the world.</p>
      </div>

      <div className="box">
        <img src={eight} alt="eight"></img>
        <h2 className="heading">Santorini</h2>
        <p className="para">A stunning island known for its white houses and breathtaking sunsets.</p>
      </div>
    </div>
  )
}


export default Product