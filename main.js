document.getElementById("btnBuscar").addEventListener("click", buscarPalabra);
document.getElementById("btnReemplazar").addEventListener("click", reemplazarPalabra);
document.getElementById("btnLimpiar").addEventListener("click", limpiarTodo);

function buscarPalabra() {
  const texto = document.getElementById("textoOriginal").value;
  const palabra = document.getElementById("palabra").value.trim();

  if (texto === "") {
    alert("Por favor ingresa un texto para analizar.");
    return;
  }

  if (palabra === "") {
    alert("Por favor ingresa una palabra, letra o carácter a buscar.");
    return;
  }

  // Buscar coincidencias sin importar mayúsculas/minúsculas
  const regex = new RegExp(`(${escapeRegExp(palabra)})`, "gi");
  const coincidencias = texto.match(regex);
  const cantidad = coincidencias ? coincidencias.length : 0;

  // Mostrar conteo
  document.getElementById("conteo").innerText =
    cantidad > 0
      ? `Se encontraron ${cantidad} coincidencia${cantidad > 1 ? "s" : ""} de "${palabra}".`
      : `No se encontraron coincidencias de "${palabra}".`;

  // Resaltar coincidencias en el texto original
  const textoMarcado = texto.replace(regex, "<mark>$1</mark>");
  document.getElementById("resultadoOriginal").innerHTML = textoMarcado;

  // Limpiar resultados modificados
  document.getElementById("resultadoModificado").innerHTML = "";
}

function reemplazarPalabra() {
  const texto = document.getElementById("textoOriginal").value;
  const palabra = document.getElementById("palabra").value.trim();
  const reemplazo = document.getElementById("reemplazo").value;

  if (palabra === "") {
    alert("Primero busca una palabra antes de reemplazar.");
    return;
  }

  // Crear expresión regular global e insensible a mayúsculas/minúsculas
  const regex = new RegExp(escapeRegExp(palabra), "gi");
  const textoReemplazado = texto.replace(regex, reemplazo);

  // Mostrar texto reemplazado (sin modificar el original)
  document.getElementById("resultadoModificado").innerHTML = textoReemplazado;
}

function limpiarTodo() {
  document.getElementById("textoOriginal").value = "";
  document.getElementById("palabra").value = "";
  document.getElementById("reemplazo").value = "";
  document.getElementById("conteo").innerText = "";
  document.getElementById("resultadoOriginal").innerHTML = "";
  document.getElementById("resultadoModificado").innerHTML = "";
}

// Evita errores con caracteres especiales al crear la RegExp
function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
