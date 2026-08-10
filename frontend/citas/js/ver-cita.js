// ==========================================
// OBTENER ID DE LA CITA
// ==========================================

const parametros = new URLSearchParams(window.location.search);

const id = parametros.get('id');


// ==========================================
// VERIFICAR ID
// ==========================================

if (!id) {

    alert('No se encontró el identificador de la cita.');

} else {

    cargarCita();

}


// ==========================================
// CARGAR CITA
// ==========================================

async function cargarCita() {

    try {

        const respuesta = await fetch(
            `http://localhost:5000/api/citas/${id}`
        );


        if (!respuesta.ok) {

            throw new Error('No se pudo obtener la cita');

        }


        const cita = await respuesta.json();

        console.log('Cita recibida:', cita);


        // ==========================================
        // DATOS DEL CLIENTE
        // ==========================================

        document.getElementById('nombre').value =
            cita.nombre || '';

        document.getElementById('documento').value =
            cita.documento || '';

        document.getElementById('telefono').value =
            cita.telefono || '';

        document.getElementById('correo').value =
            cita.correo || '';


        // ==========================================
        // DATOS DEL VEHÍCULO
        // ==========================================

        document.getElementById('placa').value =
            cita.placa || '';

        document.getElementById('marca').value =
            cita.marca || '';

        document.getElementById('modelo').value =
            cita.modelo || '';

        document.getElementById('color').value =
            cita.color || '';


        // ==========================================
        // INFORMACIÓN DE LA CITA
        // ==========================================

        document.getElementById('fecha').value =
            formatearFecha(cita.fecha);

        document.getElementById('hora').value =
            cita.hora || '';

        document.getElementById('estado').value =
            cita.estado || '';

        document.getElementById('tipoAtencion').value =
            cita.tipoAtencion || '';

        document.getElementById('prioridad').value =
            cita.prioridad || '';


        // ==========================================
        // SERVICIO
        // ==========================================

        document.getElementById('servicio').value =
            cita.servicio || '';

        document.getElementById('tecnico').value =
            cita.tecnico || '';


        // ==========================================
        // OBSERVACIONES
        // ==========================================

        document.getElementById('observaciones').value =
            cita.observaciones || '';


    } catch (error) {

        console.error(error);

        alert('No fue posible cargar la información de la cita.');

    }

}


// ==========================================
// FORMATEAR FECHA
// ==========================================

function formatearFecha(fecha) {

    if (!fecha) {

        return '';

    }

    return new Date(fecha).toLocaleDateString('es-CO');

}