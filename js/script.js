function saludar() {
  let nombre = document.getElementById("nombre").value;

  alert(`Hola ${nombre}`);

  document.getElementById("resultado").value = `Hola ${nombre}`;
}

function registrar() {
  let nombre = document.getElementById("nombre2").value;
  let programa = document.getElementById("programa2").value;

  alert(`Aprendiz: ${nombre}\nPrograma: ${programa}`);

  document.getElementById("resultado11").value = `${nombre} - ${programa}`;

  document.getElementById("resultado22").innerText = `Nombre: ${nombre} | Programa: ${programa}`;

  document.getElementById("resultado33").innerHTML = `
    <p style="color: blue;">
      <strong>Aprendiz:</strong> ${nombre}<br>
      <strong>Programa:</strong> ${programa}
    </p>`;

  document.getElementById("resultado44").textContent = `El aprendiz ${nombre} está inscrito en ${programa}`;
}
