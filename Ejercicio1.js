//Inicio
//Declaramos variables
let base, altura, area, perimetro;
//Ingresamos valores 
base = prompt("Ingrese la base del terreno en metros: ");
altura = prompt("Ingrese la altura del terreno en metros: ");
//Parseamos los valores
base = parseFloat(base);
altura = parseFloat(altura);
//Realizamos las operaciones 
area = base * altura;
perimetro = 2 * (base + altura);
//Imprimimos los resultados
alert("El área del terreno es: " + area + " metros cuadrados");
alert("El perímetro del terreno es: " + perimetro + " metros");
//Fin