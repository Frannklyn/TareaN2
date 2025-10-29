//1. Promedio de calificaciones mayores a 70
//Descripción:
//Dada una lista de calificaciones, calcular el promedio solo de aquellas que sean mayores o iguales a 70.
//Entrada:
//calificaciones = [65, 80, 90, 50, 75]
//Proceso:
//Recorrer la lista con un ciclo for.
//Sumar y contar solo las calificaciones ≥ 70.
//Calcular el promedio correspondiente.
//Salida esperada:
//Promedio de calificaciones ≥ 70: 81.67
function promNotas() {
  let cal = [65, 80, 90, 50, 75];
  let sum = 0;
  let c = 0;

  for (let i = 0; i < cal.length; i++) {
    if (cal[i] >= 70) {
      sum += cal[i];
      c++;
    }
  }
  let prom = 0;
  if (c > 0) {
    prom = sum / c;
  }
  alert("Promedio de calificaciones ≥ 70: " + prom);
}
promNotas();
//2. Contar números negativos en una lista
//Descripción:
//Dada una lista de números, contar cuántos son negativos.
//Entrada:
//numeros = [3, -5, 0, 7, -1, -8]
//Proceso:
//Usar un ciclo for para recorrer la lista.
//Contar los valores menores a 0.
//Salida esperada:
//Cantidad de números negativos: 3
function contNeg() {
  let nums = [3, -5, 0, 7, -1, -8];
  let c = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] < 0) {
      c++;
    }
  }
  alert("Cantidad de números negativos: " + c);
}
contNeg();
//3. Promedio de edades: mayores vs menores de edad
//Descripción:
//Dada una lista con edades de personas, obtener el promedio de los mayores de edad (≥ 18) y de los menores de edad (< 18).
//Entrada:
//edades = [17, 20, 35, 15, 18]
//Proceso:
//Recorrer la lista con un ciclo for.
//Separar acumuladores y contadores para mayores y menores.
//Calcular los promedios correspondientes.
//Salida esperada:
//Promedio de mayores de edad: 24.33  
//Promedio de menores de edad: 16.00
function promedioEdadesArreglos() {
  let edades = [17, 20, 35, 15, 18];
  let sumMay = 0;
  let cMay = 0;
  let sumMen = 0;
  let cMen = 0;

  for (let i = 0; i < edades.length; i++) {
    let e = edades[i]; 

    if (e >= 18) {
      sumMay = sumMay + e;
      cMay = cMay + 1;
    } else {
      sumMen = sumMen + e;
      cMen = cMen + 1;
    }
  }
  let promMay, promMen;
  if (cMay > 0) {
    promMay = sumMay / cMay;
  } else {
    promMay = 0;
  }
  if (cMen > 0) {
    promMen = sumMen / cMen;
  } else {
    promMen = 0;
  }
  alert("Promedio de mayores: " + promMay);
  alert("Promedio de menores: " + promMen);
}
promedioEdadesArreglos();

//4. Mostrar tablas de multiplicar de varios números
//Descripción:
//Dada una lista de números, mostrar la tabla de multiplicar del 1 al 10 para cada uno.
//Entrada:
//numeros = [3, 5]
//Proceso:
//Ciclo externo: recorrer cada número.
//Ciclo interno: multiplicar del 1 al 10.
//Salida esperada:
//Tabla del 3:
//3, 6, 9, 12, 15, 18, 21, 24, 27, 30
//Tabla del 5:
//5, 10, 15, 20, 25, 30, 35, 40, 45, 50
function tablas() {
  let nums = [3, 5];

  for (let i = 0; i < nums.length; i++) {
    console.log("Tabla del " + nums[i] + ":");

    for (let j = 1; j <= 10; j++) {
      console.log(nums[i] * j);
    }

    alert("--------------");
  }
}
tablas();
//5. Promedio de números pares e impares
//Descripción:
//Dada una lista de números, calcular el promedio de los pares y de los impares.
//Entrada:
//numeros = [2, 5, 8, 9, 4, 7]
//Proceso:
//Recorrer el arreglo con un ciclo for.
//Sumar y contar pares e impares por separado.
//Calcular los promedios respectivos.
//Salida esperada:
//Promedio de pares: 4.67  
//Promedio de impares: 7.00
function promParImp() {
  let nums = [2, 5, 8, 9, 4, 7];
  let sumPares = 0;
  let cPares = 0;
  let sumImp = 0;
  let cImp = 0;

  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
      sumPares += nums[i];
      cPares++;
    } else {
      sumImp += nums[i];
      cImp++;
    }
  }
  let promP = 0;
  if (cPares > 0) promP = sumPares / cPares;
  let promI = 0;
  if (cImp > 0) promI = sumImp / cImp;

  alert("Promedio de pares: " + promP);
  alert("Promedio de impares: " + promI);
}
promParImp();
