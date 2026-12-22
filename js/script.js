function saludar() {
  let nombre = document.getElementById("nombre").value;

  alert(`Hola ${nombre}`);

  document.getElementById("resultado").value = `Hola ${nombre}`;
}
