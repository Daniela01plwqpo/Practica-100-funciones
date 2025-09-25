// practica de las 100 funciones//

//1.
function eje1(arr: number[]): number[] {
  return arr.map(num => num * 2);
}
console.log( eje1([10, 20, 30]));

//2.
const eje2 = (arr: number[]): number[] => arr.filter(num => num % 2 === 0);
console.log("los pares son:", eje2([1, 2, 3, 4]));

//3.
function eje3(arr: number[]): number {
  return arr.reduce((acc, num) => acc + num, 0);
}
console.log("suma total:", eje3([17, 9, 8]));

//4 
const eje4 = (ary: string[]): void =>
ary.forEach((val, i) => console.log(`índice ${i} -> ${val}`));
eje4(["a", "b", "c"]);

//5
function eje5(ary: number[]): number | undefined {
  return ary.find(num => num > 50);
}
console.log("el mayor que 50:", eje5([100, 40, 9, 8]));

//6
const eje6 = (arr: number[]): boolean => arr.some(num => num < 0);
console.log("respuesta:", eje6([10, -20, 30]));

//7
function  eje7(ary: number[]): boolean {
  return ary.every(num => num > 10);
}
console.log("la respuesta:", eje7([1, 0, 5]));

//8

const eje8 = (ary: number[], val: number): boolean => ary.includes(val);
console.log("el valor es:", eje8([1, 2, 3], 2));

//9

function eje9(ary: string[]): string[] {
  return ary.sort();
}
console.log("Orden alfabetico:", eje9(["Daniela", "Amelia", "Maria A"]));

//10
const invertirArray = (arr: number[]): number[] => arr.reverse();

console.log("Array invertido:", invertirArray([17, 9, 2008]));

//11
function eje11(arr: number[]): number[] {
  return arr.slice(0, 5);
}
console.log("11:", eje11([1, 2, 3, 4, 5, 6]));

//12

// 12. Flecha con splice para eliminar el 3ro
const eliminarTercero = (arr: number[]): number[] => {
  arr.splice(2, 1);
  return arr;
};
console.log("12:", eliminarTercero([10, 20, 30, 40]));

// 13.
function eje13(a: number[], b: number[]): number[] {
  return a.concat(b);
}
console.log("13:", eje13([1, 2], [3, 4]));

// 14
const eje14 = (arr: any[]): any[] => arr.flat();
console.log("14:", eje14([1, [2, 3], [4]]));

// 15
function eje15(arr: number[]): number[] {
  return arr.flatMap(num => [num, num * 2]);
}
console.log("15:", eje15([1, 2, 3]));

// 16
const eje16 = (): number[] => Array(5).fill(0);
console.log("ceros:", eje16());

// 17 
function eje17(arr: number[], val: number): number {
  return arr.indexOf(val);
}
console.log(eje17([5, 10, 15], 10));

// 18
const eje18 = (arr: number[], val: number): number => arr.lastIndexOf(val);
console.log("el numero en la posicion es:", eje18([5, 10, 15, 20, 25], 1));

// 19
function eje19(arr: string[]): string {
  return arr.join("-");
}
console.log( eje19(["Hola", "soy", "daniela"]));

// 20
const eje20 = (str: string): string[] => Array.from(str);
console.log(eje20("Hola"));

// 21
function eje21(str: string): string {
  return str.charAt(0);
}
console.log( eje21("Daniela"));

// 22
const eje22 = (texto: string, palabra: string): boolean => texto.includes(palabra);
console.log( eje22("amo la pizaa", "pizza"));

// 23
function eje23(str: string): boolean {
  return str.startsWith("Hola");
}
console.log( eje23("claudia"));

// 24
const eje24= (str: string): boolean => str.endsWith("AM");
console.log("24:", eje24("12:00"));

// 25
function eje25(str: string): string {
  return str.toUpperCase();
}
console.log("25:", eje25("hola"));

// 26
const eje26 = (str: string): string => str.toLowerCase();
console.log("minuscula:", eje26("HOLA"));

// 27
function eje27(str: string): string {
  return str.trim();
}
console.log("sin espacio:", eje27("  DAniela  Valerio "));

// 28
const eje28 = (palabra: string): string => palabra.repeat(3);
console.log("28:", eje28("no"));

// 29


// 30
const eje30 = (str: string): string[] => str.split(" ");
console.log("30:", eje30("Dios es grande"));

// 31
function eje31(str: string): string {
  return str.substring(0, 5);
}
console.log("31:", eje31("Santisimo"));

// 32
const eje32 = (str: string): string => str.slice(-4);
console.log("32:",eje32("Javascript"));

// 33
function eje33(str: string, palabra: string): number {
  return str.indexOf(palabra);
}
console.log(eje33("Feliz navidad", "navidad"));

// 34
const eje34 = (str: string, char: string): number => str.lastIndexOf(char);
console.log("la ultima letra es:", eje34("Lola", "a"));

// 35


// 36


// 37
function eje37(num: number): string {
  return num.toString().padStart(5, "0");
}
console.log("37:", eje37(45));

// 38
const rellenarAsteriscos = (str: string): string => str.padEnd(10, "*");
console.log("relleno:", rellenarAsteriscos("Daniela"));

// 39
function eje39(a: string, b: string): number {
  return a.localeCompare(b);
}
console.log("la comparacion de:", eje39("Daniela", "valerio"));

// 40
const eje40 = (code: number): string => String.fromCharCode(code);
console.log("el caracter:", eje40(65)); 

// 41
function eje41(...num: number[]): number {
  return Math.max(...num);
}
console.log("el mayor es:", eje41(1, 2, 3));

// 42
const eje42 = (...num: number[]): number => Math.min(...num);
console.log("el emnro de ka kis:", eje42(10, 5, 30));

// 43
function eje43(num: number): number {
  return Math.round(num);
}
console.log("redondeo normal:", eje43(4.6));

// 44
const eje44 = (num: number): number => Math.floor(num);
console.log("redondeo bajo:", eje44(4.9));

// 45
function eje45(num: number): number {
  return Math.ceil(num);
}
console.log("redondeo arriba:", eje45(4.1));

// 46. 
const eje46 = (): number => Math.random();
console.log("nuemro entre:", eje46());

// 47
function eje47(num: number): number {
  return Math.sqrt(num);
}
console.log("raiz cuadrada de 16:", eje47(16));

// 48
const eje48 = (base: number, exp: number): number => Math.pow(base, exp);
console.log("numero elevado", eje48(2, 3));

// 49
function eje49(num: number): number {
  return Math.abs(num);
}
console.log("valor absoluto es:", eje49(-25));

// 50
const eje50 = (num: number): string => num.toFixed(2);
console.log( eje50(8.117892));

// 51
function eje51(valor: any): boolean {
    return isNaN(valor);
}
console.log("51:", eje51("a")); 
console.log("51:", eje51(1));   
// 52
const eje52 = (texto: string): number => parseInt(texto);
console.log( eje52("111"));

// 53
function eje53(texto: string): number {
    return parseFloat(texto);
}
console.log( eje53("10.78"));

// 54
const eje54 = (num: number): boolean => Number.isInteger(num);
console.log("54:", eje54(10));  
console.log(eje54(3.98));

// 55
function eje55(num: number): number {
    return Math.trunc(num);
}
console.log(eje55(9.09));
