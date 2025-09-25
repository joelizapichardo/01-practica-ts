function duplicarValores(arr: number[]): number[] {
  return arr.map(num => num * 2);
}
console.log(duplicarValores([5,9,8]));


const obtenerPares = (arr: number[]): number[] =>
  arr.filter(num => num % 2 === 0);
console.log(obtenerPares([5, 8, 9, 10]));

function sumaTotal(arr: number[]): number {
  return arr.reduce((acc, num) => acc + num, 0);
}
console.log(sumaTotal([5, 9, 8]));

const imprimirConIndice = (arr: any[]): void =>
  arr.forEach((elem, i) => console.log(i, elem));
imprimirConIndice(["j", "d", "p"]);

function mayorQue50(arr: number[]): number | undefined {
  return arr.find(num => num > 50);
}
console.log(mayorQue50([10, 60, 20]));

const hayNegativos = (arr: number[]): boolean =>
  arr.some(num => num < 0);
console.log(hayNegativos([5, -3, 9])); // true


function todosMayores10(arr: number[]): boolean {
  return arr.every(num => num > 10);
}
console.log(todosMayores10([15, 20, 30]));


const existeValor = (arr: any[], val: any): boolean =>
  arr.includes(val);
console.log(existeValor([5, 9, 8], 9)); 


function ordenarStrings(arr: string[]): string[] {
  return arr.sort();
}
console.log(ordenarStrings(["pera", "manzana", "uva"]));


const invertir = (arr: any[]): any[] => arr.reverse();
console.log(invertir([1, 2, 3])); 


function primeros5(arr: any[]): any[] {
  return arr.slice(0, 5);
}
console.log(primeros5([1, 2, 3, 4, 5, 6, 7])); 


const eliminarTercero = (arr: any[]): any[] => {
  arr.splice(2, 1);
  return arr;
};
console.log(eliminarTercero([10, 20, 30, 40])); 


function unirArrays(a: any[], b: any[]): any[] {
  return a.concat(b);
}
console.log(unirArrays([1, 2], [3, 4])); 


const aplanar = (arr: any[]): any[] => arr.flat();
console.log(aplanar([1, [2, 3], [4, 5]]));

function duplicarExpandir(arr: number[]): number[] {
  return arr.flatMap(num => [num, num * 2]);
}
console.log(duplicarExpandir([1, 2])); 


const llenarCeros = (): number[] => Array(5).fill(0);
console.log(llenarCeros()); 


function posicionElemento(arr: any[], val: any): number {
  return arr.indexOf(val);
}
console.log(posicionElemento([5, 10, 15], 10)); // 1


const ultimaPosicion = (arr: any[], val: any): number =>
  arr.lastIndexOf(val);
console.log(ultimaPosicion([1, 2, 3, 2], 2)); // 3


function unirConGuiones(arr: string[]): string {
  return arr.join("-");

  const stringToArray = (str: string): string[] =>
  Array.from(str);
console.log(stringToArray("Hola")); 
}

function primerCaracter(str: string): string {
  return str.charAt(0);
}
console.log(primerCaracter("Hola")); 

const contienePalabra = (texto: string, palabra: string): boolean =>
  texto.includes(palabra);
console.log(contienePalabra("Hola mundo", "mundo")); 

function comienzaConHola(str: string): boolean {
  return str.startsWith("Hola");
}
console.log(comienzaConHola("Hola gente")); 

const terminaConCom = (str: string): boolean =>
  str.endsWith(".com");
console.log(terminaConCom("google.com")); 


function aMayusculas(str: string): string {
  return str.toUpperCase();
}
console.log(aMayusculas("hola")); 


const aMinusculas = (str: string): string =>
  str.toLowerCase();
console.log(aMinusculas("HOLA"));

function quitarEspacios(str: string): string {
  return str.trim();
}
console.log(quitarEspacios("   hola   "));

const repetirPalabra = (str: string): string =>
  str.repeat(3);
console.log(repetirPalabra("hey")); 

const dividirOracion = (str: string): string[] =>
  str.split(" ");
console.log(dividirOracion("Hola mundo bonito"));

function numeroMayor(...nums: number[]): number {
  return Math.max(...nums);
}
console.log(numeroMayor(5, 9, 3, 15));

const numeroMenor = (...nums: number[]): number =>
  Math.min(...nums);
console.log(numeroMenor(5, 9, 3, 15)); // 3


function redondear(num: number): number {
  return Math.round(num);
}
console.log(redondear(4.6));


const redondearAbajo = (num: number): number =>
  Math.floor(num);
console.log(redondearAbajo(4.9)); 


function redondearArriba(num: number): number {
  return Math.ceil(num);
}
console.log(redondearArriba(4.1)); 


const numeroAleatorio = (): number =>
  Math.random();
console.log(numeroAleatorio()); 


function raizCuadrada(num: number): number {
  return Math.sqrt(num);
}
console.log(raizCuadrada(25)); 


const elevar = (base: number, exponente: number): number =>
  Math.pow(base, exponente);
console.log(elevar(2, 3)); 

function valorAbsoluto(num: number): number {
  return Math.abs(num);
}
console.log(valorAbsoluto(-15)); 