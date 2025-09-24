import React from "react";
import '../hojas-de-estilo/Pantalla.css'
/* Children para usar info adentro de aperturas y cierres */
const Pantalla = ({ input }) => {
    return (
        <div className="input">
            {input}
        </div>
    );
}

export default Pantalla;