const formulario = document.getElementById('formCita');

formulario.addEventListener('submit', async function(event) {

    // Evitar que la página se recargue
    event.preventDefault();

    // ==========================================
    // OBTENER LOS DATOS DEL FORMULARIO
    // ==========================================

    const datosCita = {

        nombre: document.getElementById('nombre').value,

        documento: document.getElementById('documento').value,

        telefono: document.getElementById('telefono').value,

        correo: document.getElementById('correo').value,

        placa: document.getElementById('placa').value,

        marca: document.getElementById('marca').value,

        modelo: document.getElementById('modelo').value,

        color: document.getElementById('color').value,

        anio: document.getElementById('anio').value,

        kilometraje: document.getElementById('kilometraje').value,

        fecha: document.getElementById('fecha').value,

        hora: document.getElementById('hora').value,

        estado: document.getElementById('estado').value,

        tipoAtencion: document.getElementById('tipoAtencion').value,

        prioridad: document.getElementById('prioridad').value,

        servicio: document.getElementById('servicio').value,

        tecnico: document.getElementById('tecnico').value,

        observaciones: document.getElementById('observaciones').value

    };


    // ==========================================
    // ENVIAR DATOS AL BACKEND
    // ==========================================

    try {

        const respuesta = await fetch(
            'http://localhost:5000/api/citas',
            {

                method: 'POST',

                headers: {

                    'Content-Type': 'application/json'

                },

                body: JSON.stringify(datosCita)

            }
        );


        // ==========================================
        // OBTENER RESPUESTA DEL SERVIDOR
        // ==========================================

        const resultado = await respuesta.json();


        // ==========================================
        // VERIFICAR RESULTADO
        // ==========================================

        if (respuesta.ok) {

            alert('✅ Cita registrada correctamente');

            // Redirigir a la lista de citas
            window.location.href = 'listar-citas.html';

        } else {

            alert(
                '❌ Error al registrar la cita: ' +
                resultado.mensaje
            );

        }


    } catch (error) {

        console.error(error);

        alert(
            '❌ No se pudo conectar con el servidor'
        );

    }

});