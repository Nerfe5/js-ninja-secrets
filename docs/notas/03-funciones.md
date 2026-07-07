# Capítulo 3 — First-class functions (Funciones de primera clase)

## 📝 Resumen del capítulo

- Escribir código sofisticado en JS depende de entenderlo como lenguaje funcional.
- Las funciones son **objetos de primera clase** — se tratan como cualquier otro objeto en JS.
- Todo lo que podemos hacer con objetos, podemos hacerlo con funciones:
  - Crearlas mediante literales
  - Asignarlas a variables o propiedades
  - Pasarlas como parámetros
  - Retornarlas como resultado de otra función
  - Asignarles propiedades y métodos
- La capacidad especial que las distingue de otros objetos: pueden ser **invocadas**.

## 🔑 Conceptos clave

### Callbacks
Una función de devolución de llamada (callback) es una función que se pasa como argumento para que otro código la llame después.

- **Síncrono:** el callback se ejecuta inmediatamente en el mismo hilo.
```js
  numbers.sort(function sortAsc(a, b){ return a - b; });
```
- **Asíncrono:** el callback espera a que ocurra algo (un evento, una respuesta, un tiempo).
```js
  myButton.addEventListener("click", function handleClick(){ alert("Clicked"); });
```

### Funciones como objetos — propiedades en funciones (3.2.1)
Las funciones pueden tener propiedades igual que cualquier objeto. Esto permite:

```js
// Almacenar funciones para referencia posterior
var store = {
  nextId: 1,
  cache: {},
  add: function(fn) {
    if (!fn.id) {
      fn.id = this.nextId++;
      this.cache[fn.id] = fn;
      return true;
    }
  }
};
```

> 🔑 `fn` es solo el apodo local que `store.add` le pone al argumento que recibe. Si se llama `store.add(ninja)`, adentro `fn` ES `ninja`.

> 🔑 `this` dentro de `store.add()` se refiere a `store` — porque la función se llama como método de ese objeto. (Se profundiza en Cap. 4)

### Memoización — funciones de automemoria (3.2.2)
Una función puede recordar sus propios resultados usando sus propiedades:

```js
function isPrime(value) {
  if (!isPrime.answers) isPrime.answers = {};
  if (isPrime.answers[value] !== undefined) return isPrime.answers[value];

  var prime = value !== 1;
  for (var i = 2; i < value; i++) {
    if (value % i === 0) { prime = false; break; }
  }
  return isPrime.answers[value] = prime;
}
```

> 🔑 `return isPrime.answers[value] = prime` hace dos cosas a la vez: guarda el resultado Y lo retorna.
> 💡 Conexión con React: `useMemo` es exactamente este patrón — si los datos no cambiaron, retorna el resultado guardado sin recalcular.

### Tipos de funciones (3.3)

| Tipo | Sintaxis | Característica |
|------|----------|----------------|
| Declaración | `function nombre(){}` | Debe tener nombre, sentencia independiente |
| Expresión | `var f = function(){}` | Puede no tener nombre, parte de otra sentencia |
| Flecha | `() => {}` | Sintaxis concisa, `this` heredado del contexto exterior |

> 🔑 Diferencia clave flecha vs expresión: además de la sintaxis más corta, `this` se comporta diferente — las flechas heredan el `this` de donde fueron definidas. (Se profundiza en Cap. 4)

> 🔑 Función flecha sin llaves `{}` → return implícito. Con llaves → necesita `return` explícito o retorna `undefined`.

### Parámetro vs Argumento (3.4)
- **Parámetro** → variable en la **definición** de la función
- **Argumento** → valor real en la **llamada** a la función

```js
function useless(ninjaCallback) { // ninjaCallback es el PARÁMETRO
  return ninjaCallback();
}
useless(getText); // getText es el ARGUMENTO
```

### Parámetros REST (3.4.1)
Agrupa los argumentos restantes en un array:

```js
function test(a, b, ...c){}
test(1, 2, 3, 4, 5); // a=1, b=2, c=[3,4,5]
test();              // a=undefined, b=undefined, c=[]
```

### Parámetros predeterminados (3.4.2)
Valor por defecto si no se pasa argumento:

```js
function getNinjaWieldingWeapon(ninja, weapon = "katana"){
  return ninja + " " + weapon;
}
getNinjaWieldingWeapon("Yoshi");            // "Yoshi katana"
getNinjaWieldingWeapon("Yoshi", "wakizashi"); // "Yoshi wakizashi"
```

## ❓ Preguntas clave del capítulo ("Did you know?")

**P1: ¿En qué situaciones se usan callbacks síncronos y asíncronos?**
- **Síncrono:** cuando la función devuelve un valor inmediato — ej. `sort` con una función comparadora.
- **Asíncrono:** cuando el callback espera la resolución de algo — ej. un `addEventListener` que espera un click.

**P2: ¿Cuál es la diferencia entre función flecha y expresión de función?**
La flecha es sintácticamente más concisa, y además `this` se comporta diferente — las flechas heredan el `this` del contexto donde fueron definidas, las expresiones de función tienen su propio `this` según cómo se invocan. (Cap. 4 lo detalla)

**P3: ¿Por qué usar parámetros predeterminados?**
Para casos donde un valor casi siempre es el mismo — como una configuración por defecto en una app que el usuario puede cambiar, pero que si no cambia, usa el valor predeterminado.

## 🔗 Conexión con lo que ya sé

- Los callbacks son la base de todos los event handlers de React (`onClick`, `onChange`, etc.)
- La razón por la que un HOC aplicado dentro del render rompe el estado: cada render crea una **nueva referencia de función** (un objeto nuevo) — React no reconoce que es "la misma" y desmonta/remonta el componente.
- `useMemo` de React es memoización — exactamente el patrón de `isPrime.answers`.
