// logica principal del formulario
let contadorFamiliares = 1;

// cuando carga la pagina
document.addEventListener('DOMContentLoaded', () => {
    // cargo los datos del json
    cargarDatosJSON();
    
    // asigno los eventos
    asignarEventos();
    
    // evento para añadir familiar
    document.getElementById('btnAgregarFamiliar').addEventListener('click', agregarFamiliar);
    
    // evento del formulario
    document.getElementById('formularioRegistro').addEventListener('submit', procesarFormulario);
});

// asigno eventos a los campos
function asignarEventos() {
    // datos alumno
    document.getElementById('nombre').addEventListener('blur', (e) => {
        validarTexto(e.target, 'nombre');
    });
    
    document.getElementById('apellidos').addEventListener('blur', (e) => {
        validarTexto(e.target, 'apellidos');
    });
    
    document.getElementById('nif').addEventListener('blur', (e) => {
        validarCampoNIF(e.target);
    });
    
    document.getElementById('lenguaMaterna').addEventListener('change', (e) => {
        validarSelect(e.target, 'lengua materna');
    });
    
    document.getElementById('idiomasConocidos').addEventListener('change', (e) => {
        validarMultiselect(e.target, 'idioma');
    });
    
    // direccion
    document.getElementById('pais').addEventListener('change', (e) => {
        validarSelect(e.target, 'país');
    });
    
    document.getElementById('ciudad').addEventListener('change', (e) => {
        validarSelect(e.target, 'ciudad');
    });
    
    document.getElementById('poblacion').addEventListener('change', (e) => {
        validarSelect(e.target, 'población');
    });
    
    document.getElementById('direccionCompleta').addEventListener('blur', (e) => {
        validarTexto(e.target, 'dirección');
    });
    
    document.getElementById('codigoPostal').addEventListener('blur', (e) => {
        validarCampoCP(e.target);
    });
    
    // datos academicos
    document.getElementById('colegioProcedencia').addEventListener('blur', (e) => {
        validarTexto(e.target, 'colegio de procedencia');
    });
    
    document.getElementById('nivelAlcanzado').addEventListener('change', (e) => {
        validarSelect(e.target, 'nivel alcanzado');
    });
    
    document.getElementById('idiomasEstudiados').addEventListener('change', (e) => {
        validarMultiselect(e.target, 'idioma estudiado');
    });
    
    document.getElementById('nivelSolicitado').addEventListener('change', (e) => {
        validarSelect(e.target, 'nivel solicitado');
    });
}

// añado un nuevo familiar
function agregarFamiliar() {
    contadorFamiliares++;
    
    const contenedor = document.getElementById('familiares-container');
    const nuevoFamiliar = document.createElement('div');
    nuevoFamiliar.className = 'familiar-item border p-3 mb-3';
    nuevoFamiliar.id = `familiar-${contadorFamiliares}`;
    
    nuevoFamiliar.innerHTML = `
        <div class="d-flex justify-content-between align-items-center mb-2">
            <h5>Familiar ${contadorFamiliares}</h5>
            <button type="button" class="btn btn-danger btn-sm" onclick="eliminarFamiliar(${contadorFamiliares})">
                Eliminar
            </button>
        </div>
        
        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Nombre *</label>
                <input type="text" class="form-control familiar-nombre" required>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Apellidos *</label>
                <input type="text" class="form-control familiar-apellidos" required>
            </div>
        </div>
        
        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">NIF *</label>
                <input type="text" class="form-control familiar-nif" required maxlength="9">
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Profesión *</label>
                <select class="form-select profesion" required></select>
            </div>
        </div>
        
        <div class="row">
            <div class="col-md-6 mb-3">
                <label class="form-label">Ciudad de nacimiento *</label>
                <select class="form-select ciudad-nacimiento" required></select>
            </div>
            <div class="col-md-6 mb-3">
                <label class="form-label">Lengua materna *</label>
                <select class="form-select lengua-materna" required></select>
            </div>
        </div>
        
        <div class="mb-3">
            <label class="form-label">Idiomas conocidos *</label>
            <select class="form-select idiomas-conocidos" multiple required size="4"></select>
            <small class="form-text">Mantén Ctrl para seleccionar varios</small>
        </div>
    `;
    
    contenedor.appendChild(nuevoFamiliar);
    
    // recargo los desplegables para el nuevo familiar
    cargarLenguas();
    cargarIdiomas();
    cargarProfesiones();
    cargarCiudadesNacimiento();
    
    // asigno eventos al nuevo familiar
    const familiarDiv = document.getElementById(`familiar-${contadorFamiliares}`);
    
    familiarDiv.querySelector('.familiar-nombre').addEventListener('blur', (e) => {
        validarTexto(e.target, 'nombre familiar');
    });
    
    familiarDiv.querySelector('.familiar-apellidos').addEventListener('blur', (e) => {
        validarTexto(e.target, 'apellidos familiar');
    });
    
    familiarDiv.querySelector('.familiar-nif').addEventListener('blur', (e) => {
        validarCampoNIF(e.target);
    });
}

// elimino un familiar
function eliminarFamiliar(id) {
    const familiar = document.getElementById(`familiar-${id}`);
    if (familiar) {
        familiar.remove();
    }
}

// proceso el formulario y creo el objeto alumno
function procesarFormulario(e) {
    e.preventDefault();
    
    // valido todo el formulario
    let valido = validarFormularioCompleto();
    
    if (!valido) {
        alert('Por favor, corrige los errores en el formulario');
        return;
    }
    
    // obtengo datos del alumno
    const nombre = document.getElementById('nombre').value;
    const apellidos = document.getElementById('apellidos').value;
    const nif = document.getElementById('nif').value.toUpperCase();
    const lenguaMaterna = document.getElementById('lenguaMaterna').value;
    const idiomasSelect = document.getElementById('idiomasConocidos');
    const idiomas = Array.from(idiomasSelect.selectedOptions).map(opt => opt.value);
    
    // uso el builder para crear el alumno
    const builder = new AlumnoBuilder();
    builder.setDatosPersonales(nombre, apellidos, nif, lenguaMaterna, idiomas);
    
    // añado los familiares
    const familiares = document.querySelectorAll('.familiar-item');
    familiares.forEach(familiarDiv => {
        const familiar = {
            nombre: familiarDiv.querySelector('.familiar-nombre').value,
            apellidos: familiarDiv.querySelector('.familiar-apellidos').value,
            nif: familiarDiv.querySelector('.familiar-nif').value.toUpperCase(),
            profesion: familiarDiv.querySelector('.profesion').value,
            ciudadNacimiento: familiarDiv.querySelector('.ciudad-nacimiento').value,
            lenguaMaterna: familiarDiv.querySelector('.lengua-materna').value,
            idiomas: Array.from(familiarDiv.querySelector('.idiomas-conocidos').selectedOptions).map(opt => opt.value)
        };
        
        builder.agregarFamiliar(familiar);
    });
    
    // añado direccion
    const direccion = {
        pais: document.getElementById('pais').value,
        ciudad: document.getElementById('ciudad').value,
        poblacion: document.getElementById('poblacion').value,
        direccionCompleta: document.getElementById('direccionCompleta').value,
        codigoPostal: document.getElementById('codigoPostal').value
    };
    builder.setDireccion(direccion);
    
    // añado datos academicos
    const idiomasEstudiadosSelect = document.getElementById('idiomasEstudiados');
    const datosAcademicos = {
        colegio: document.getElementById('colegioProcedencia').value,
        nivelAlcanzado: document.getElementById('nivelAlcanzado').value,
        idiomasEstudiados: Array.from(idiomasEstudiadosSelect.selectedOptions).map(opt => opt.value),
        nivelSolicitado: document.getElementById('nivelSolicitado').value
    };
    builder.setDatosAcademicos(datosAcademicos);
    
    // añado info medica
    const alergiasSelect = document.getElementById('alergias');
    const infoMedica = {
        alergias: Array.from(alergiasSelect.selectedOptions).map(opt => opt.value),
        medicacion: document.getElementById('medicacion').value
    };
    builder.setInfoMedica(infoMedica);
    
    // construyo el alumno final
    const alumno = builder.build();
    
    console.log('Alumno creado:', alumno);
    
    // muestro el modal con el resumen
    mostrarModalResumen(alumno);
}

// valido todo el formulario
function validarFormularioCompleto() {
    let valido = true;
    
    // valido datos alumno
    valido = validarTexto(document.getElementById('nombre'), 'nombre') && valido;
    valido = validarTexto(document.getElementById('apellidos'), 'apellidos') && valido;
    valido = validarCampoNIF(document.getElementById('nif')) && valido;
    valido = validarSelect(document.getElementById('lenguaMaterna'), 'lengua materna') && valido;
    valido = validarMultiselect(document.getElementById('idiomasConocidos'), 'idioma') && valido;
    
    // valido familiares
    const familiares = document.querySelectorAll('.familiar-item');
    if (familiares.length === 0) {
        alert('Debes añadir al menos un familiar');
        return false;
    }
    
    familiares.forEach(familiarDiv => {
        valido = validarTexto(familiarDiv.querySelector('.familiar-nombre'), 'nombre familiar') && valido;
        valido = validarTexto(familiarDiv.querySelector('.familiar-apellidos'), 'apellidos familiar') && valido;
        valido = validarCampoNIF(familiarDiv.querySelector('.familiar-nif')) && valido;
        valido = validarSelect(familiarDiv.querySelector('.profesion'), 'profesión') && valido;
        valido = validarSelect(familiarDiv.querySelector('.ciudad-nacimiento'), 'ciudad nacimiento') && valido;
        valido = validarSelect(familiarDiv.querySelector('.lengua-materna'), 'lengua materna') && valido;
        valido = validarMultiselect(familiarDiv.querySelector('.idiomas-conocidos'), 'idioma') && valido;
    });
    
    // valido direccion
    valido = validarSelect(document.getElementById('pais'), 'país') && valido;
    valido = validarSelect(document.getElementById('ciudad'), 'ciudad') && valido;
    valido = validarSelect(document.getElementById('poblacion'), 'población') && valido;
    valido = validarTexto(document.getElementById('direccionCompleta'), 'dirección completa') && valido;
    valido = validarCampoCP(document.getElementById('codigoPostal')) && valido;
    
    // valido datos academicos
    valido = validarTexto(document.getElementById('colegioProcedencia'), 'colegio') && valido;
    valido = validarSelect(document.getElementById('nivelAlcanzado'), 'nivel alcanzado') && valido;
    valido = validarMultiselect(document.getElementById('idiomasEstudiados'), 'idioma estudiado') && valido;
    valido = validarSelect(document.getElementById('nivelSolicitado'), 'nivel solicitado') && valido;
    
    return valido;
}

// muestro el modal con el resumen
function mostrarModalResumen(alumno) {
    const modalBody = document.getElementById('modalResumenBody');
    modalBody.innerHTML = alumno.mostrarResumen();
    
    // muestro el modal
    const modal = new bootstrap.Modal(document.getElementById('modalResumen'));
    modal.show();
}

// confirmo el registro
function confirmarRegistro() {
    alert('¡Registro completado con éxito!');
    // aqui podria enviar los datos al servidor
    document.getElementById('formularioRegistro').reset();
    location.reload();
}
