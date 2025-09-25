function duplicarValores(arr) {
    return arr.map(function (num) { return num * 2; });
}
console.log(duplicarValores([5, 9, 8]));
var obtenerPares = function (arr) {
    return arr.filter(function (num) { return num % 2 === 0; });
};
console.log(obtenerPares([5, 8, 9, 10]));
function sumaTotal(arr) {
    return arr.reduce(function (acc, num) { return acc + num; }, 0);
}
console.log(sumaTotal([5, 9, 8]));
var imprimirConIndice = function (arr) {
    return arr.forEach(function (elem, i) { return console.log(i, elem); });
};
imprimirConIndice(["j", "d", "p"]);
function mayorQue50(arr) {
    return arr.find(function (num) { return num > 50; });
}
console.log(mayorQue50([10, 60, 20]));
var hayNegativos = function (arr) {
    return arr.some(function (num) { return num < 0; });
};
console.log(hayNegativos([5, -3, 9])); // true
function todosMayores10(arr) {
    return arr.every(function (num) { return num > 10; });
}
console.log(todosMayores10([15, 20, 30]));
var existeValor = function (arr, val) {
    return arr.includes(val);
};
console.log(existeValor([5, 9, 8], 9));
function ordenarStrings(arr) {
    return arr.sort();
}
console.log(ordenarStrings(["pera", "manzana", "uva"]));
var invertir = function (arr) { return arr.reverse(); };
console.log(invertir([1, 2, 3]));
function primeros5(arr) {
    return arr.slice(0, 5);
}
console.log(primeros5([1, 2, 3, 4, 5, 6, 7]));
var eliminarTercero = function (arr) {
    arr.splice(2, 1);
    return arr;
};
console.log(eliminarTercero([10, 20, 30, 40]));
function unirArrays(a, b) {
    return a.concat(b);
}
console.log(unirArrays([1, 2], [3, 4]));
var aplanar = function (arr) { return arr.flat(); };
console.log(aplanar([1, [2, 3], [4, 5]]));
function duplicarExpandir(arr) {
    return arr.flatMap(function (num) { return [num, num * 2]; });
}
console.log(duplicarExpandir([1, 2]));
var llenarCeros = function () { return Array(5).fill(0); };
console.log(llenarCeros());
function posicionElemento(arr, val) {
    return arr.indexOf(val);
}
console.log(posicionElemento([5, 10, 15], 10)); // 1
var ultimaPosicion = function (arr, val) {
    return arr.lastIndexOf(val);
};
console.log(ultimaPosicion([1, 2, 3, 2], 2)); // 3
function unirConGuiones(arr) {
    return arr.join("-");
    var stringToArray = function (str) {
        return Array.from(str);
    };
    console.log(stringToArray("Hola"));
}
function primerCaracter(str) {
    return str.charAt(0);
}
console.log(primerCaracter("Hola"));
var contienePalabra = function (texto, palabra) {
    return texto.includes(palabra);
};
console.log(contienePalabra("Hola mundo", "mundo"));
function comienzaConHola(str) {
    return str.startsWith("Hola");
}
console.log(comienzaConHola("Hola gente"));
var terminaConCom = function (str) {
    return str.endsWith(".com");
};
console.log(terminaConCom("google.com"));
function aMayusculas(str) {
    return str.toUpperCase();
}
console.log(aMayusculas("hola"));
var aMinusculas = function (str) {
    return str.toLowerCase();
};
console.log(aMinusculas("HOLA"));
function quitarEspacios(str) {
    return str.trim();
}
console.log(quitarEspacios("   hola   "));
var repetirPalabra = function (str) {
    return str.repeat(3);
};
console.log(repetirPalabra("hey"));
var dividirOracion = function (str) {
    return str.split(" ");
};
console.log(dividirOracion("Hola mundo bonito"));
function numeroMayor() {
    var nums = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nums[_i] = arguments[_i];
    }
    return Math.max.apply(Math, nums);
}
console.log(numeroMayor(5, 9, 3, 15));
var numeroMenor = function () {
    var nums = [];
    for (var _i = 0; _i < arguments.length; _i++) {
        nums[_i] = arguments[_i];
    }
    return Math.min.apply(Math, nums);
};
console.log(numeroMenor(5, 9, 3, 15)); // 3
function redondear(num) {
    return Math.round(num);
}
console.log(redondear(4.6));
var redondearAbajo = function (num) {
    return Math.floor(num);
};
console.log(redondearAbajo(4.9));
function redondearArriba(num) {
    return Math.ceil(num);
}
console.log(redondearArriba(4.1));
var numeroAleatorio = function () {
    return Math.random();
};
console.log(numeroAleatorio());
function raizCuadrada(num) {
    return Math.sqrt(num);
}
console.log(raizCuadrada(25));
var elevar = function (base, exponente) {
    return Math.pow(base, exponente);
};
console.log(elevar(2, 3));
function valorAbsoluto(num) {
    return Math.abs(num);
}
console.log(valorAbsoluto(-15));
