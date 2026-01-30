// clase alumno con prototype
function Alumno(nombre, apellidos, nif, lenguaMaterna, idiomas) {
    this.nombre = nombre;
    this.apellidos = apellidos;
    this.nif = nif;
    this.lenguaMaterna = lenguaMaterna;
    this.idiomas = idiomas;
    this.familiares = [];
    this.direccion = {};
    this.datosAcademicos = {};
    this.infoMedica = {};
}

// metodos del prototype
Alumno.prototype.agregarFamiliar = function(familiar) {
    this.familiares.push(familiar);
}

Alumno.prototype.setDireccion = function(direccion) {
    this.direccion = direccion;
}

Alumno.prototype.setDatosAcademicos = function(datos) {
    this.datosAcademicos = datos
}

Alumno.prototype.setInfoMedica = function(info) {
    this.infoMedica = info;
}

Alumno.prototype.mostrarResumen = function() {
    let resumen = `
        <div class="resumen-alumno">
            <h4>Datos del Alumno</h4>
            <p><strong>Nombre completo:</strong> ${this.nombre} ${this.apellidos}</p>
            <p><strong>NIF:</strong> ${this.nif}</p>
            <p><strong>Lengua materna:</strong> ${this.lenguaMaterna}</p>
            <p><strong>Idiomas:</strong> ${this.idiomas.join(', ')}</p>
            
            <h4 class="mt-3">Familiares</h4>`;
    
    // muestro todos los familiares
    this.familiares.forEach((fam, index) => {
        resumen += `
            <div class="familiar-info">
                <p><strong>Familiar ${index + 1}:</strong> ${fam.nombre} ${fam.apellidos}</p>
                <p><strong>NIF:</strong> ${fam.nif}</p>
                <p><strong>Profesión:</strong> ${fam.profesion}</p>
                <p><strong>Ciudad nacimiento:</strong> ${fam.ciudadNacimiento}</p>
                <p><strong>Lengua materna:</strong> ${fam.lenguaMaterna}</p>
                <p><strong>Idiomas:</strong> ${fam.idiomas.join(', ')}</p>
            </div>
        `;
    });
    
    resumen += `
            <h4 class="mt-3">Dirección</h4>
            <p><strong>País:</strong> ${this.direccion.pais}</p>
            <p><strong>Ciudad:</strong> ${this.direccion.ciudad}</p>
            <p><strong>Población:</strong> ${this.direccion.poblacion}</p>
            <p><strong>Dirección completa:</strong> ${this.direccion.direccionCompleta}</p>
            <p><strong>Código postal:</strong> ${this.direccion.codigoPostal}</p>
            
            <h4 class="mt-3">Datos Académicos</h4>
            <p><strong>Colegio procedencia:</strong> ${this.datosAcademicos.colegio}</p>
            <p><strong>Nivel alcanzado:</strong> ${this.datosAcademicos.nivelAlcanzado}</p>
            <p><strong>Idiomas estudiados:</strong> ${this.datosAcademicos.idiomasEstudiados.join(', ')}</p>
            <p><strong>Nivel solicitado:</strong> ${this.datosAcademicos.nivelSolicitado}</p>
            
            <h4 class="mt-3">Información Médica</h4>
            <p><strong>Alergias:</strong> ${this.infoMedica.alergias.length > 0 ? this.infoMedica.alergias.join(', ') : 'Ninguna'}</p>
            <p><strong>Medicación:</strong> ${this.infoMedica.medicacion || 'Ninguna'}</p>
        </div>
    `;
    
    return resumen;
}

// patron builder para construir el objeto alumno
class AlumnoBuilder {
    constructor() {
        this.alumno = null;
    }
    
    setDatosPersonales(nombre, apellidos, nif, lengua, idiomas) {
        this.alumno = new Alumno(nombre, apellidos, nif, lengua, idiomas);
        return this;
    }
    
    agregarFamiliar(familiar) {
        if(this.alumno) {
            this.alumno.agregarFamiliar(familiar);
        }
        return this;
    }
    
    setDireccion(direccion) {
        if(this.alumno) {
            this.alumno.setDireccion(direccion);
        }
        return this;
    }
    
    setDatosAcademicos(datos) {
        if(this.alumno) {
            this.alumno.setDatosAcademicos(datos)
        }
        return this
    }
    
    setInfoMedica(info) {
        if(this.alumno) {
            this.alumno.setInfoMedica(info);
        }
        return this;
    }
    
    build() {
        return this.alumno;
    }
}
