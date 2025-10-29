//1. Promedio de calificaciones mayores a 70
//Descripción:
//Dadas n calificaciones de estudiantes, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
//Entrada / Proceso:
//Ingresar la cantidad de calificaciones n.
//Leer n notas dentro de un ciclo for.
//Acumular y contar solo las notas ≥ 70.
//Calcular el promedio correspondiente.
//Salida esperada:
//Ingrese número de calificaciones: 5  
//Notas: 65, 80, 90, 50, 75  
//Promedio de notas ≥ 70: 81.67
function Promedios () {
let n = parseInt(prompt("Ingrese la cantidad de calificaciones:"));
let suma = 0;         
let c = 0;     

for (let i = 0; i < n; i++) {
  let nota = parseFloat(prompt("Ingrese la nota #" + (i + 1) + ":"));
  
  if (nota >= 70) {    
    suma = suma + nota;
    c++;
  }
}

if (c > 0) {
  let promedio = suma / c;
  alert("Promedio de notas ≥ 70: " + promedio);
} else {
  alert("No hay notas mayores o iguales a 70.");
    }
}
Promedios();
//2. Contar cuántos números negativos se ingresan
//Descripción:
//Ingresar n números y contar cuántos son negativos.
//Entrada / Proceso:
//Leer n.
//Usar un ciclo for o while para pedir los números.
//Contar los valores menores a 0.
//Salida esperada:
//Ingrese cuántos números desea ingresar: 6  
//Valores: 3, -5, 0, 7, -1, -8  
//Cantidad de negativos: 3
function negativos () {
  let n = parseInt(prompt("¿Cuántos números desea ingresar?"));
  let negativos = 0; 

for (let i = 0; i < n; i++) {
  let num = parseFloat(prompt("Ingrese el número " + (i + 1) + ":"));
  
  if (num < 0) {
    negativos = negativos + 1; 
  }
}

alert("Cantidad de números negativos: " + negativos);
}
negativos();
//3. Promedio de edades: mayores vs menores de edad
//Descripción:
//Dadas las edades de un grupo de personas, obtener el promedio de los mayores de edad (≥ 18 años) y de los menores de edad (< 18 años).
//Entrada / Proceso:
//Ingresar el número de personas n.
//Leer las edades una por una con un ciclo.
//Mantener contadores y acumuladores separados para mayores y menores.
//Calcular los promedios respectivos.
//Salida esperada:
//Ingrese número de personas: 5  
//Edades: 17, 20, 35, 15, 18  
//Promedio de mayores de edad: 24.33  
//Promedio de menores de edad: 16.00
function promMayores () {
    let n = parseInt(prompt("Ingrese el número de personas:"));
    let sumMayores = 0;
    let cMayores = 0;
    let sumMenores = 0;
    let cMenores = 0;
   for (let i = 0; i < n; i++) {
    let edad = parseInt(prompt("Ingrese la edad:"));
    if (edad >= 18) {
      sumMayores += edad;
      cMayores++;
    } else {
      sumMenores += edad;
      cMenores++;
    }
  }
    let promMayores = 0;
  if (cMayores > 0) {
    promMayores = sumMayores / cMayores;
    }
    let promMenores = 0;
  if (cMenores > 0) {
    promMenores = sumMenores / cMenores;
    }
  alert("Promedio de mayores de edad: " + promMayores);
  alert("Promedio de menores de edad: " + promMenores);
  }
promMayores();
//4. Mostrar la tabla de multiplicar de un número
//Descripción:
//Dado un solo número, mostrar su tabla de multiplicar del 1 al 10.
//Entrada / Proceso:
//Ingresar el número.
//Usar un ciclo for desde 1 hasta 10.
//Mostrar el producto en cada iteración.
//Salida esperada:
//Ingrese un número: 4  
//Tabla del 4:
//4 × 1 = 4  
//4 × 2 = 8  
//4 × 3 = 12    
function TablaMulti () {
  let num = parseInt(prompt("Ingrese un número:"));

console.log("Tabla del " + num + ":");

for (let i = 1; i <= 10; i++) {
  alert(num + " x " + i + " = " + (num * i));
  }
}
TablaMulti();
//5. Promedio de números pares e impares
//Descripción:
//Ingresar n números y calcular el promedio de los números pares y de los números impares por separado.
//Entrada / Proceso:
//Ingresar n.
//Leer cada número dentro de un ciclo for.
//Acumular por separado los pares (n % 2 == 0) y los impares (n % 2 != 0).
//Calcular los promedios respectivos.
//Salida esperada:
//Ingrese cantidad de números: 6  
//Valores: 2, 5, 8, 9, 4, 7  
//Promedio de pares: 4.67  
//Promedio de impares: 7.00
function PromParEImpar () {
  let n = parseInt(prompt("Ingrese la cantidad de números:"));
  let sumPares = 0;
  let cPares = 0;
  let sumImpares = 0;
  let cImpares = 0;

  for (let i = 0; i < n; i++) {
    let num = parseInt(prompt("Ingrese un número:"));
    if (num % 2 === 0) { 
      sumPares += num;
      cPares++;
    } else {
      sumImpares += num;
      cImpares++;
    }
  }
    let promPares = 0;
  if (cPares > 0) {
    promPares = sumPares / cPares;
  }
  let promImpares = 0;
  if (cImpares > 0) {
    promImpares = sumImpares / cImpares;
  }
  alert("Promedio de números pares: " + promPares);
  alert("Promedio de números impares: " + promImpares);
}
PromParEImpar();
//