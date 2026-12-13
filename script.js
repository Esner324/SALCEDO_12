document.addEventListener('DOMContentLoaded', () => {
  const discoContenedor = document.getElementById('discoContenedor');
  const discoExterior = document.getElementById('discoExterior');
  const discoVinilo = document.getElementById('discoVinilo');
  const btnPausar = document.getElementById('btnPausar');
  const textoEstado = document.getElementById('textoEstado');
  const puntoEstado = document.getElementById('puntoEstado');

  const inputFoto = document.getElementById('inputFoto');
  const fotoMarco = document.getElementById('fotoMarco');

  let pausado = false;

  function alternarGiro() {
    pausado = !pausado;

    if (pausado) {
      discoExterior.classList.add('pausado');
      discoVinilo.classList.add('pausado');
      textoEstado.textContent = 'Reanudar disco';
      puntoEstado.style.backgroundColor = '#887b7f';
    } else {
      discoExterior.classList.remove('pausado');
      discoVinilo.classList.remove('pausado');
      textoEstado.textContent = 'Pausar disco';
      puntoEstado.style.backgroundColor = '#c86d3b';
    }
  }

  discoContenedor.addEventListener('click', alternarGiro);
  btnPausar.addEventListener('click', alternarGiro);

  // Permite cambiar la foto del marco inferior desde el dispositivo
  inputFoto.addEventListener('change', (evento) => {
    const archivo = evento.target.files[0];
    if (!archivo) return;

    const lector = new FileReader();
    lector.onload = (e) => {
      fotoMarco.src = e.target.result;
    };
    lector.readAsDataURL(archivo);
  });
});