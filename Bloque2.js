//1. Contar caracteres de varias frases publicitarias
//Dado un arreglo con frases publicitarias, contar cuántos caracteres tiene cada una.
//Entrada:
//["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"]
//Salida:
//"La tecnología avanza" → 19 caracteres  
function FrasesArreglos () {
    let f = ["La tecnología avanza", "Innovar para crecer", "Calidad garantizada"];
for (let i = 0; i < f.length; i++) {
  alert(f[i] + " tiene " + f[i].length + " caracteres");
}
  }
FrasesArreglos();
//2. Contar apariciones de una vocal en cada título
//Dado un arreglo de títulos y una vocal específica, contar cuántas veces aparece esa vocal en cada título.
//Entrada:
//["Programación avanzada", "Desarrollo web", "Análisis de datos"]
//vocal = 'a'
//Salida:
//"Programación avanzada" → 5 veces la 'a'  
function contarCaracteresArreglos() {
  let t = ["Programación avanzada", "Desarrollo web", "Análisis de datos"];
  let v = "a";

  for (let i = 0; i < t.length; i++) {
    let c = 0;
    let f = t[i];

    for (let j = 0; j < f.length; j++) {
      if (f[j].toLowerCase() === v) {
        c++;
      }
    }

    alert(f + " → " + c + " veces la '" + v + "'");
  }
}
contarCaracteresArreglos();
//3. Invertir los nombres de varios productos
//Dado un arreglo con nombres de productos, mostrar cada uno invertido.
//Entrada:
//["Laptop", "Celular", "Tablet"]
//Salida:
//"Laptop" → "potpaL"  
//"Celular" → "raluleC"  
//"Tablet" → "telbaT"
function invertirArreglos() {
  let p= ["Laptop", "Celular", "Tablet"];

  for (let i = 0; i < p.length; i++) {
    let palabra = p[i];
    let inv = "";

    for (let j = palabra.length - 1; j >= 0; j--) {
      inv += palabra[j];
    }

    alert(palabra + " → " + inv);
  }
}
invertirArreglos();
//4. Comparar longitudes de nombres de ciudades
//Dado un arreglo con nombres de ciudades, identificar cuál tiene más letras.
//Entrada:
//["Milagro", "Guayaquil", "Quito", "Cuenca"]
//Salida:
//"La ciudad con más letras es 'Guayaquil' (9 letras)."
function ciudadMasLarga() {
  let c = ["Milagro", "Guayaquil", "Quito", "Cuenca"];
  let mayor = c[0]; 

  for (let i = 1; i < c.length; i++) {
    if (c[i].length > mayor.length) {
      mayor = c[i];
    }
  }

  alert("La ciudad con más letras es '" + mayor + "' (" + mayor.length + " letras).");
}
ciudadMasLarga();
//5. Obtener iniciales de varios cargos profesionales
//Dado un arreglo con nombres de cargos profesionales, obtener las iniciales de cada uno.
//Entrada:
//["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"]
//Salida:
//"Director General Académico" → D.G.A.  
//"Jefe de Laboratorio" → J.D.L.  
//"Asistente Administrativo" → A.A.
function obtenerInicialesArreglos() {
  let cargos = ["Director General Académico", "Jefe de Laboratorio", "Asistente Administrativo"];

  for (let i = 0; i < cargos.length; i++) {
    let cargo = cargos[i];
    let iniciales = "";

    for (let j = 0; j < cargo.length; j++) {
      if (j === 0 || cargo[j - 1] === " ") {
        iniciales += cargo[j].toUpperCase() + ".";
      }
    }

    alert(cargo + " → " + iniciales);
  }
}

obtenerInicialesArreglos();
