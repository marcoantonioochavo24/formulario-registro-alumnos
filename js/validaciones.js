// funciones de validacion

// valido el nif con letra correcta
function validarNIF(nif) {
    // formato basico
    const regexNIF = /^[0-9]{8}[A-Z]$/;
    
    if (!regexNIF.test(nif)) {
        return false;
    }
    
    // validacion de la letra
    const letras = 'TRWAGMYFPDXBNJZSQVHLCKE';
    const numero = parseInt(nif.substr(0, 8));
    const letra = nif.substr(8, 1);
    
    // calculo la letra correcta
    const letraCorrecta = letras[numero % 23];
    
    return letra === letraCorrecta;
}

// valido el codigo postal
function validarCodigoPostal(cp) {
    const regexCP = /^[0-9]{5}$/;
    return regexCP.test(cp);
}

// valido que el campo no este vacio
function validarCampoObligatorio(valor) {
    return valor.trim() !== '';
}

// muestro mensaje de error
function mostrarError(input, mensaje) {
    const parent = input.parentElement;
    let errorDiv = parent.querySelector('.error-message');
    
    if (!errorDiv) {
        errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        parent.appendChild(errorDiv);
    }
    
    errorDiv.textContent = mensaje;
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
}

// quito el mensaje de error
function quitarError(input) {
    const parent = input.parentElement;
    const errorDiv = parent.querySelector('.error-message');
    
    if (errorDiv) {
        errorDiv.remove();
    }
    
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
}

// valido un campo de texto obligatorio
function validarTexto(input, nombreCampo) {
    const valor = input.value;
    
    if (!validarCampoObligatorio(valor)) {
        mostrarError(input, `El campo ${nombreCampo} es obligatorio`);
        return false
    }
    
    quitarError(input);
    return true;
}

// valido el campo nif
function validarCampoNIF(input) {
    const nif = input.value.toUpperCase();
    
    if (!validarCampoObligatorio(nif)) {
        mostrarError(input, 'El NIF es obligatorio');
        return false;
    }
    
    if (!validarNIF(nif)) {
        mostrarError(input, 'El NIF no tiene un formato válido (ej: 12345678A)');
        return false;
    }
    
    quitarError(input);
    return true;
}

// valido el campo codigo postal
function validarCampoCP(input) {
    const cp = input.value;
    
    if (!validarCampoObligatorio(cp)) {
        mostrarError(input, 'El código postal es obligatorio');
        return false;
    }
    
    if (!validarCodigoPostal(cp)) {
        mostrarError(input, 'El código postal debe tener 5 dígitos');
        return false;
    }
    
    quitarError(input);
    return true;
}

// valido un select obligatorio
function validarSelect(select, nombreCampo) {
    const valor = select.value;
    
    if (valor === '' || valor === null) {
        mostrarError(select, `Debes seleccionar ${nombreCampo}`);
        return false;
    }
    
    quitarError(select);
    return true;
}

// valido multiselect obligatorio
function validarMultiselect(select, nombreCampo) {
    const opciones = Array.from(select.selectedOptions);
    
    if (opciones.length === 0) {
        mostrarError(select, `Debes seleccionar al menos un ${nombreCampo}`);
        return false;
    }
    
    quitarError(select);
    return true;
}
