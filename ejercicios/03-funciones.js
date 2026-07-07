// ejercicios/03-funciones.js

function assert(condition, message) {
  if (condition) {
    console.log(`✅ ${message}`);
  } else {
    console.log(`❌ ${message}`);
  }
}

// ------------------------------------------------------------
// Ejercicio 1: callbacks síncronos vs asíncronos
// ------------------------------------------------------------

// Un callback síncrono se ejecuta inmediatamente
function ejecutar(fn) {
  return fn();
}

const resultado = ejecutar(() => "Soy un callback síncrono");
assert(resultado === "Soy un callback síncrono", "El callback síncrono se ejecutó y retornó su valor");

// ------------------------------------------------------------
// Ejercicio 2: el patrón store.add (funciones con propiedades)
// ------------------------------------------------------------

var store = {
  nextId: 1,
  cache: {},
  add: function(fn) {
    if(!fn.id){
  fn.id = this.nextId++;
  this.cache[fn.id] = fn;
  return true;
}
  }
};

function ninja(){}
assert(store.add(ninja), "ninja fue agregada al store");
assert(!store.add(ninja), "ninja no se agregó dos veces");

// ------------------------------------------------------------
// Ejercicio 3: memoización (funciones de automemoria)
// ------------------------------------------------------------

function isPrime(value) {
 if(!isPrime.answers){
  isPrime.answers = {};
}
if(isPrime.answers[value] !== undefined){
  return isPrime.answers[value];
}
var prime = value !== 1;

for (var i = 2; i < value; i++) {
  if (value % i === 0) {
    prime = false;
    break;
  }
}
return isPrime.answers[value] = prime;

}

assert(isPrime(5), "5 es primo");
assert(isPrime.answers[5], "El resultado de 5 fue cacheado");
assert(!isPrime(1), "1 no es primo");
assert(isPrime(7), "7 es primo");

// ------------------------------------------------------------
// Ejercicio 4: parámetros REST
// ------------------------------------------------------------

function sumar(a, b, ...resto) {
return a + b + resto.reduce((acumulador, elemento) => acumulador + elemento, 0);
}

assert(sumar(1, 2) === 3, "sumar(1, 2) === 3");
assert(sumar(1, 2, 3, 4, 5) === 15, "sumar(1, 2, 3, 4, 5) === 15");

// ------------------------------------------------------------
// Ejercicio 5: parámetros predeterminados
// ------------------------------------------------------------

function getNinjaWieldingWeapon(ninja, weapon = "katana") {
  return ninja + " " + weapon
}

assert(getNinjaWieldingWeapon("Yoshi") === "Yoshi katana", "Arma por defecto es katana");
assert(getNinjaWieldingWeapon("Yoshi", "wakizashi") === "Yoshi wakizashi", "Arma personalizada wakizashi");
