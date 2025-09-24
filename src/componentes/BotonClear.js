import React from "react";
import '../hojas-de-estilo/BotonClear.css'
/* Children para usar info adentro de aperturas y cierres */
const BotonClear = (props) => {

    return (
        <div className='boton-clear' onClick={props.manejarClear} >
            {props.children}
        </div>
    );
}

export default BotonClear;