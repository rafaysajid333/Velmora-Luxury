import React from "react";
import { motion } from "framer-motion";

export default function App() {
  return (
    <div style={{background:"black", color:"white", minHeight:"100vh", fontFamily:"Poppins, sans-serif"}}>
      <div style={{textAlign:"center", padding:"100px"}}>
        <motion.h1 
          initial={{opacity:0, y:20}} 
          animate={{opacity:1, y:0}}
          style={{fontSize:"60px", letterSpacing:"5px"}}
        >
          VELMORA
        </motion.h1>
        <p>Luxury Fashion by Ch Rafay Sajid</p>
        <a href="https://wa.me/923395179992" target="_blank">
          <button style={{padding:"15px 30px", marginTop:"20px", cursor:"pointer"}}>
            Order on WhatsApp
          </button>
        </a>
      </div>
    </div>
  );
}
