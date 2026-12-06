"use strict";

const letrasDePalabra = /[a-zñáéíóúü]/i;
const palabras = /[a-zñáéíóúü]+/gi;
const vocales = /[aeiouáéíóúü]/gi;
const consonantes = /[bcdfghjklmnñpqrstvwxyz]/gi;
const limitesPalabra = "a-zñáéíóúü";

const resultados = {
  palabras: document.getElementById("palabras"),
  vocales: document.getElementById("vocales"),
  consonantes: document.getElementById("consonantes"),
  lazaro: document.getElementById("lazaro"),
  ciego: document.getElementById("ciego"),
  clerigo: document.getElementById("clerigo"),
  arcipreste: document.getElementById("arcipreste"),
  miMujer: document.getElementById("mi-mujer")
};

const estado = document.getElementById("estado");
const indicador = document.getElementById("indicador");
const formatoNumero = new Intl.NumberFormat("es");

function contarCoincidencias(texto, expresion) {
  return Array.from(texto.matchAll(expresion)).length;
}

function contarPalabraExacta(lista, palabra) {
  return lista.reduce((total, actual) => total + Number(actual === palabra), 0);
}

function analizar(texto) {
  const normalizado = texto.toLocaleLowerCase("es");
  const listaPalabras = normalizado.match(palabras) || [];
  const limite = `[^${limitesPalabra}]`;
  const expresionMiMujer = new RegExp(
    `(?:^|${limite})mi[ \\r\\n]+mujer(?=$|${limite})`,
    "g"
  );

  return {
    palabras: listaPalabras.length,
    vocales: contarCoincidencias(normalizado, vocales),
    consonantes: contarCoincidencias(normalizado, consonantes),
    lazaro: contarPalabraExacta(listaPalabras, "lázaro"),
    ciego: contarPalabraExacta(listaPalabras, "ciego"),
    clerigo: contarPalabraExacta(listaPalabras, "clérigo"),
    arcipreste: contarPalabraExacta(listaPalabras, "arcipreste"),
    miMujer: contarCoincidencias(normalizado, expresionMiMujer)
  };
}

function mostrarResultados(datos) {
  for (const [clave, elemento] of Object.entries(resultados)) {
    elemento.textContent = formatoNumero.format(datos[clave]);
  }
}

async function cargarArchivo() {
  try {
    const respuesta = await fetch("lazarillo_limpio.txt");
    if (!respuesta.ok) {
      throw new Error(`El servidor respondió con el estado ${respuesta.status}.`);
    }

    const texto = await respuesta.text();
    mostrarResultados(analizar(texto));
    estado.textContent = "Análisis completado.";
    indicador.classList.add("correcto");
  } catch (error) {
    estado.classList.add("error");
    indicador.classList.add("error");
    if (window.location.protocol === "file:") {
      estado.textContent = "No se puede leer el archivo al abrir la página directamente. Iníciala desde un servidor local.";
    } else {
      estado.textContent = `No se pudo cargar lazarillo_limpio.txt: ${error.message}`;
    }
  }
}

cargarArchivo();
