
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";


const CLAVE_API = "OfbZTuZ0KCLlMmUKdIpOGk6vSwg78GCBjoAfhiHI";


async function obtenerFotografia(clave, fecha = "") {
  let url = `https://api.nasa.gov/planetary/apod?api_key=${clave}`;
  if (fecha) url += `&date=${fecha}`;
  const respuesta = await fetch(url);
  return await respuesta.json();
}

function formatearFecha(cadena) {
  const opciones = { year: "numeric", month: "long", day: "numeric" };
  return new Date(cadena).toLocaleDateString("es-ES", opciones);
}

function crearMensaje(nombre) {
  return `Bienvenido, ${nombre},en esta pagina podras observar la foto del dia publicada por la mismisima NASA!!! \n Tambien puedes visualizar imagenes de eventos importantes del descubrimiento espacial `;
}

function esFechaFutura(cadena) {
  return new Date(cadena) > new Date();
}

function generarFechasAleatorias(cantidad = 3) {
  const fechas = [];
  for (let i = 0; i < cantidad; i++) {
    const inicio = new Date(1995, 5, 16).getTime(); 
    const hoy = new Date().getTime();
    const aleatorio = new Date(inicio + Math.random() * (hoy - inicio));
    fechas.push(aleatorio.toISOString().split("T")[0]);
  }
  return fechas;
}


function Encabezado() {
  return (
    <div className="text-center mb-4">
      <h1>NASA Fotografía del Día</h1>
      <h3>{crearMensaje("Carlos")}</h3>
    </div>
  );
}

function SelectorFecha({ alBuscar }) {
  const [fecha, setFecha] = useState("");

  const manejarClick = () => {
    if (fecha && !esFechaFutura(fecha)) {
      alBuscar(fecha);
    } else {
      alert("Selecciona una fecha válida");
    }
  };

  return (
    <div className="d-flex justify-content-center mb-4">
      <input
        type="date"
        className="form-control w-auto me-2"
        value={fecha}
        onChange={(e) => setFecha(e.target.value)}
      />
      <button className="btn btn-primary" onClick={manejarClick}>
        Buscar
      </button>
    </div>
  );
}

function TarjetaImagen({ item }) {
  return (
    <div className="card mb-4 shadow-sm">
      <img src={item.url} className="card-img-top" alt={item.title} />
      <div className="card-body">
        <h5 className="card-title">{item.title}</h5>
        <p className="card-text">
          <strong>Fecha:</strong> {formatearFecha(item.date)}
        </p>
        <p>{item.explanation}</p>
      </div>
    </div>
  );
}

function App() {
  const [fotografiaDia, setFotografiaDia] = useState(null);
  const [imagenesExtra, setImagenesExtra] = useState([]);

  useEffect(() => {
    // Cargar foto principal
    obtenerFotografia(CLAVE_API).then((data) => setFotografiaDia(data));

    // Cargar 3 fotos aleatorias
    const fechas = generarFechasAleatorias(3);
    Promise.all(fechas.map((f) => obtenerFotografia(CLAVE_API, f))).then((data) =>
      setImagenesExtra(data)
    );
  }, []);

  const buscarPorFecha = async (fecha) => {
    const data = await obtenerFotografia(CLAVE_API, fecha);
    setFotografiaDia(data);
  };

  return (
    <div className="container py-4">
      <Encabezado />
      <SelectorFecha alBuscar={buscarPorFecha} />

      {fotografiaDia && <TarjetaImagen item={fotografiaDia} />}

      <h2 className="mt-5 mb-3 text-center">Eventos importantes</h2>
      <div className="row">
        {imagenesExtra.map((img, index) => (
          <div className="col-md-4" key={index}>
            <TarjetaImagen item={img} />
          </div>
        ))}
      </div>
    </div>
  );
}


export default App;
