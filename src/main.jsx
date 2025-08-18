import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import "./scroll.css";
import "./bizcore.css";
import Portfolio from "./Portfolio.jsx";
import VMEPage from "./VMEPage.jsx";
import BizCorePage from "./BizCorePage.jsx";
import AVGmarketPage from "./AVGmarketPage.jsx";
import AVGRestaurantPage from "./AVGRestaurantPage.jsx";

function App(){
  const pick = () => {
    const hash = location.hash.replace('#','').toLowerCase();
    if (hash === 'vme') return 'vme';
    if (hash === 'bizcore') return 'bizcore';
    if (hash === 'avgmarket') return 'avgmarket';
    if (hash === 'avgrestaurant') return 'avgrestaurant';
    return 'portfolio';
  };
  const [route, setRoute] = useState(pick());
  useEffect(()=>{
    const onHash = () => setRoute(pick());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  },[]);
  
  if (route === 'vme') return <VMEPage/>;
  if (route === 'bizcore') return <BizCorePage/>;
  if (route === 'avgmarket') return <AVGmarketPage/>;
  if (route === 'avgrestaurant') return <AVGRestaurantPage/>;
  return <Portfolio/>;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App/>
  </React.StrictMode>
);
