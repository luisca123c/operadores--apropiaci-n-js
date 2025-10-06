//inicio
//Declaramos las variables
let  nota1, nota2, nota3, promedio;
//Ingresamos los valores
nota1 = prompt("Ingrese la primera nota: ");
nota2 = prompt("Ingrese la segunda nota: ");
nota3 = prompt("Ingrese la tercera nota: ");
//Parseamos los valores
nota1 = parseFloat(nota1);
nota2 = parseFloat(nota2);
nota3 = parseFloat(nota3);
//Realizamos la operacion
promedio = (nota1 + nota2 + nota3) / 3;
//Imprimimos el resultado
alert("El promedio del aprendiz es: " + promedio);
//fin