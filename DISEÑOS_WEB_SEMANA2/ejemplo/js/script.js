document.getElementById("petForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const mascota = document.getElementById("mascota").value;
  const especie = document.getElementById("especie").value;
  const edad = document.getElementById("edad").value;
  const propietario = document.getElementById("propietario").value;
  const telefono = document.getElementById("telefono").value;

  const li = document.createElement("li");
  li.textContent = `${mascota} (${especie}, ${edad} años) - Dueño: ${propietario}, Tel: ${telefono}`;
  document.getElementById("listaMascotas").appendChild(li);

  this.reset();
});

document.getElementById("hospitalForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const mascota = document.getElementById("hospMascota").value;
  const motivo = document.getElementById("motivo").value;
  const fecha = document.getElementById("fechaHosp").value;

  const li = document.createElement("li");
  li.textContent = `Mascota: ${mascota} - Motivo: ${motivo} - Fecha: ${fecha}`;
  document.getElementById("listaHosp").appendChild(li);

  this.reset();
});

document.getElementById("consultaForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const mascota = document.getElementById("consultaMascota").value;
  const descripcion = document.getElementById("consultaTexto").value;

  const li = document.createElement("li");
  li.textContent = `Mascota: ${mascota} - Consulta: ${descripcion}`;
  document.getElementById("listaConsultas").appendChild(li);

  this.reset();
});
