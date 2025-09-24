import React from "react";
import '../hojas-de-estilo/Boton.css'
/* Children para usar info adentro de aperturas y cierres */
function Boton(props) {

    const esOperador = (valor) => {
        /* Funcion para saber si no es un numero */
        return isNaN(valor) && (valor !== '.') && (valor !== '=');
    };

    /* Se pueden usar <button></button> para facilitar la lectura */

    if (esOperador(props.children)) {

        return (
            /* Se le asigna como funcion flecha para que muestre con su retorno el resultado. */
            <div className={'boton-contenedor operador'} onClick={() => props.manejarClic(props.children)} >
                {props.children}
            </div>
        );

    } else {

        return (
            /* Se le asigna como funcion flecha para que muestre con su retorno el resultado. */
            <div className={`boton-contenedor`} onClick={() => props.manejarClic(props.children)} >
                {props.children}
            </div>
        );

    }

    /* Otra forma arriba */
    /* return (
        Se le asigna como funcion flecha para que muestre con su retorno el resultado.
        <div className={`boton-contenedor ${esOperador(props.children) ? 'operador' : ''}`.trimEnd()} onClick={()=>props.manejarClic(props.children)} >
            {props.children}
        </div>
    ); */
}

export default Boton;