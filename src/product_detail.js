// import { useState } from "react";
// import "./product_detail.css";

// import one from "./one.jpeg";
// import two from "./two.jpeg";
// import three from "./three.jpeg";

// // import { useLocation } from "react-router-dom";
// import { useLocation } from "react-router-dom";

// function ProductDetail() {
  
//   // const { state } = useLocation();
//   const location = useLocation();
//   const state = location.state || {};


//   const images = [one, two, three];
//   const [index, setIndex] = useState(0);

//   const next = () => {
//     setIndex((i) => (i + 1) % images.length);
//   };

//   const prev = () => {
//     setIndex((i) => (i - 1 + images.length) % images.length);
//   };

//   return (
//     <div className="product-section">
//       {/* IMAGE SLIDER */}
//       <div className="image-slider">
//         <button className="arrow left" onClick={prev}>❮</button>
//         <img src={images[index]} alt="product" />
//         <button className="arrow right" onClick={next}>❯</button>
//       </div>

//       {/* PRODUCT DETAILS */}
//       <h1 className="product-title">{state.title}</h1>
//       <h2 className="product-price">₹{state.price}</h2>

//       <p className="product-desc">
//         {state.description}
//       </p>

//       <button className="buy-now">
       
//     Buy Now
//     </button>
//     </div>
//   );
// }

// export default ProductDetail;


import { useState } from "react";
import "./product_detail.css";

import one from "./one.jpeg";
import two from "./two.jpeg";
import three from "./three.jpeg";

import { useLocation, useNavigate } from "react-router-dom";

function ProductDetail() {
  const location = useLocation();
  const navigate = useNavigate();   // ✅ THIS WAS MISSING
  const state = location.state || {};

  const images = [one, two, three];
  const [index, setIndex] = useState(0);

  const next = () => setIndex((i) => (i + 1) % images.length);
  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);

  return (
    <div className="product-section">
      <div className="image-slider">
        <button className="arrow left" onClick={prev}>❮</button>
        <img src={images[index]} alt="product" />
        <button className="arrow right" onClick={next}>❯</button>
      </div>

      <h1 className="product-title">{state.title}</h1>
      <h2 className="product-price">₹{state.price}</h2>
      <p className="product-desc">{state.description}</p>

      <button
        className="buy-now"
        onClick={() =>
          navigate("/buy", {
            state: {
              price: state.price,
              title: state.title
            }
          })
        }
      >
        Buy Now
      </button>
    </div>
  );
}

export default ProductDetail;


