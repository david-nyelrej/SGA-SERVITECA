// ==========================================
// LISTAR CITAS DESDE EL BACKEND
// ==========================================

async function cargarCitas() {

    try {

        const respuesta = await fetch('http://localhost:5000/api/citas');

        if (!respuesta.ok) {

            throw new Error('No se pudieron obtener las citas');

        }

        const citas = await respuesta.json();

        console.log('Citas recibidas:', citas);

        mostrarCitas(citas);

    } catch (error) {

        console.error('Error:', error);

        const tabla = document.getElementById('tablaCitas');

        tabla.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-danger">
                    Error al cargar las citas
                </td>
            </tr>
        `;

    }

}


// ==========================================
// MOSTRAR CITAS EN LA TABLA
// ==========================================

function mostrarCitas(citas) {

    const tabla = document.getElementById('tablaCitas');

    const total = document.getElementById('totalCitas');

    // Actualizar contador

    total.textContent = citas.length;

    // Limpiar tabla

    tabla.innerHTML = '';


    // Si no existen citas

    if (citas.length === 0) {

        tabla.innerHTML = `
            <tr>
                <td colspan="7" class="text-center">
                    No hay citas registradas
                </td>
            </tr>
        `;

        return;

    }


    // Recorrer las citas

    citas.forEach(cita => {

        const fila = document.createElement('tr');

        fila.innerHTML = `

            <td>
                ${formatearFecha(cita.fecha)}
            </td>

            <td>
                ${cita.hora || ''}
            </td>

            <td>
                ${cita.nombre || ''}
            </td>

            <td>
                ${cita.placa || ''}
            </td>

            <td>
                ${cita.servicio || ''}
            </td>

            <td>
                ${crearEstado(cita.estado)}
            </td>

            <td>

                <button
                    class="btn btn-warning btn-sm"
                    title="Editar"
                    onclick="editarCita('${cita._id}')">

                    <i class="bi bi-pencil-square"></i>

                </button>

                <button
                    class="btn btn-info btn-sm"
                    title="Ver"
                    onclick="verCita('${cita._id}')">

                    <i class="bi bi-eye-fill"></i>

                </button>

                <button
                    class="btn btn-danger btn-sm"
                    title="Cancelar"
                    onclick="cancelarCita('${cita._id}')">

                    <i class="bi bi-x-circle-fill"></i>

                </button>

            </td>

        `;

        tabla.appendChild(fila);

    });

}


// ==========================================
// FORMATEAR FECHA
// ==========================================

function formatearFecha(fecha) {

    if (!fecha) {

        return '';

    }

    const fechaObjeto = new Date(fecha);

    return fechaObjeto.toLocaleDateString('es-CO');

}


// ==========================================
// MOSTRAR ESTADO
// ==========================================

function crearEstado(estado) {

    let clase = 'bg-secondary';

    if (estado === 'Programada') {

        clase = 'bg-warning text-dark';

    }

    if (estado === 'Confirmada') {

        clase = 'bg-primary';

    }

    if (estado === 'En proceso') {

        clase = 'bg-info text-dark';

    }

    if (estado === 'Finalizada') {

        clase = 'bg-success';

    }

    if (estado === 'Cancelada') {

        clase = 'bg-danger';

    }

    return `
        <span class="badge ${clase}">
            ${estado || 'Sin estado'}
        </span>
    `;

}


// ==========================================
// EDITAR CITA
// ==========================================

function editarCita(id) {

    window.location.href = `editar-cita.html?id=${id}`;

}


// ==========================================
// VER CITA
// ==========================================

function verCita(id) {

    window.location.href = `ver-cita.html?id=${id}`;

}


// ==========================================
// CANCELAR CITA
// ==========================================

function cancelarCita(id) {

    const confirmar = confirm(
        '¿Está seguro de que desea cancelar esta cita?'
    );

    if (!confirmar) {

        return;

    }

    alert(
        'La función de cancelar se conectará al backend en el siguiente paso.'
    );

}


// ==========================================
// CARGAR CITAS AL ABRIR LA PÁGINA
// ==========================================

cargarCitas();
