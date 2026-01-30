// cargo los datos desde el json
let datosJSON = null;

async function cargarDatosJSON() {
    try {
        const response = await fetch('datos.json');
        datosJSON = await response.json();
        
        // cargo todos los desplegables
        cargarLenguas();
        cargarIdiomas();
        cargarProfesiones();
        cargarNivelesEstudio();
        cargarAlergias();
        cargarPaises();
        cargarCiudadesNacimiento();
        
        console.log('Datos cargados correctamente');
    } catch (error) {
        console.error('Error al cargar datos:', error);
    }
}

// cargo las lenguas maternas
function cargarLenguas() {
    const selects = document.querySelectorAll('.lengua-materna');
    
    selects.forEach(select => {
        select.innerHTML = '<option value="">Seleccionar...</option>';
        datosJSON.lenguas.forEach(lengua => {
            const option = document.createElement('option');
            option.value = lengua;
            option.textContent = lengua;
            select.appendChild(option);
        });
    });
}

// cargo los idiomas
function cargarIdiomas() {
    const selects = document.querySelectorAll('.idiomas-conocidos');
    
    selects.forEach(select => {
        select.innerHTML = '';
        datosJSON.idiomas.forEach(idioma => {
            const option = document.createElement('option');
            option.value = idioma;
            option.textContent = idioma;
            select.appendChild(option);
        });
    });
}

// cargo profesiones
function cargarProfesiones() {
    const selects = document.querySelectorAll('.profesion');
    
    selects.forEach(select => {
        select.innerHTML = '<option value="">Seleccionar...</option>';
        datosJSON.profesiones.forEach(prof => {
            const option = document.createElement('option');
            option.value = prof;
            option.textContent = prof;
            select.appendChild(option);
        });
    });
}

// cargo niveles de estudio
function cargarNivelesEstudio() {
    const selectAlcanzado = document.getElementById('nivelAlcanzado');
    const selectSolicitado = document.getElementById('nivelSolicitado');
    
    const selects = [selectAlcanzado, selectSolicitado];
    
    selects.forEach(select => {
        select.innerHTML = '<option value="">Seleccionar...</option>';
        datosJSON.nivelesEstudio.forEach(nivel => {
            const option = document.createElement('option');
            option.value = nivel;
            option.textContent = nivel;
            select.appendChild(option);
        });
    });
}

// cargo las alergias
function cargarAlergias() {
    const select = document.getElementById('alergias');
    select.innerHTML = '';
    
    datosJSON.alergias.forEach(alergia => {
        const option = document.createElement('option');
        option.value = alergia;
        option.textContent = alergia;
        select.appendChild(option);
    });
}

// cargo los paises
function cargarPaises() {
    const select = document.getElementById('pais');
    select.innerHTML = '<option value="">Seleccionar país...</option>';
    
    Object.keys(datosJSON.paises).forEach(pais => {
        const option = document.createElement('option');
        option.value = pais;
        option.textContent = pais;
        select.appendChild(option);
    });
}

// cargo ciudades segun el pais seleccionado
function cargarCiudades(pais) {
    const select = document.getElementById('ciudad');
    select.innerHTML = '<option value="">Seleccionar ciudad...</option>';
    
    // reseteo poblacion
    document.getElementById('poblacion').innerHTML = '<option value="">Primero selecciona ciudad...</option>';
    
    if (pais && datosJSON.paises[pais]) {
        Object.keys(datosJSON.paises[pais]).forEach(ciudad => {
            const option = document.createElement('option');
            option.value = ciudad;
            option.textContent = ciudad;
            select.appendChild(option);
        });
        
        select.disabled = false;
    } else {
        select.disabled = true;
    }
}

// cargo poblaciones segun la ciudad
function cargarPoblaciones(pais, ciudad) {
    const select = document.getElementById('poblacion');
    select.innerHTML = '<option value="">Seleccionar población...</option>';
    
    if (pais && ciudad && datosJSON.paises[pais] && datosJSON.paises[pais][ciudad]) {
        datosJSON.paises[pais][ciudad].forEach(poblacion => {
            const option = document.createElement('option');
            option.value = poblacion;
            option.textContent = poblacion;
            select.appendChild(option);
        });
        
        select.disabled = false;
    } else {
        select.disabled = true;
    }
}

// cargo ciudades de nacimiento
function cargarCiudadesNacimiento() {
    const selects = document.querySelectorAll('.ciudad-nacimiento');
    
    selects.forEach(select => {
        select.innerHTML = '<option value="">Seleccionar...</option>';
        datosJSON.ciudadesNacimiento.forEach(ciudad => {
            const option = document.createElement('option');
            option.value = ciudad;
            option.textContent = ciudad;
            select.appendChild(option);
        });
    });
}

// evento cuando cambio el pais
document.addEventListener('DOMContentLoaded', () => {
    const selectPais = document.getElementById('pais');
    const selectCiudad = document.getElementById('ciudad');
    
    if (selectPais) {
        selectPais.addEventListener('change', (e) => {
            cargarCiudades(e.target.value);
        });
    }
    
    if (selectCiudad) {
        selectCiudad.addEventListener('change', (e) => {
            const pais = document.getElementById('pais').value;
            cargarPoblaciones(pais, e.target.value);
        });
    }
});
