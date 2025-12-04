const passwordInput = document.getElementById('password');
const tokenizedSection = document.getElementById('tokenized-section');
const tokenizedValue = document.getElementById('tokenized-value');
const resultSection = document.getElementById('result-section');
const resultIcon = document.getElementById('result-icon');
const resultCategory = document.getElementById('result-category');
const resultMessage = document.getElementById('result-message');
const strengthBar = document.getElementById('strength-bar');

//función para tokenizar la contraseña según el alfabeto 
function tokenizePassword(password) {
    return password.split('').map(char => {
        if (/[A-Z]/.test(char)) return 'U';
        if (/[a-z]/.test(char)) return 'l';
        if (/[0-9]/.test(char)) return 'd';
        if (/[@#$%&!]/.test(char)) return 'S';
        return '?'; //carácter no válido
    }).join('');
}

//función para contar ocurrencias de un patrón
function countMatches(str, pattern) {
    const matches = str.match(pattern);
    return matches ? matches.length : 0;
}

//función para actualizar la barra de fortaleza
function updateStrengthBar(strength) {
    const segments = strengthBar.querySelectorAll('.strength-segment');
    segments.forEach((segment, index) => {
        segment.className = 'strength-segment';
        if (index < strength) {
            segment.classList.add(`active-${strength}`);
        }
    });
}

//función para actualizar el ícono del resultado
function updateResultIcon(isValid) {
    if (isValid) {
        resultIcon.innerHTML = `
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
            <polyline points="22 4 12 14.01 9 11.01"></polyline>
        `;
        resultIcon.classList.add('valid');
        resultIcon.classList.remove('invalid');
    } else {
        resultIcon.innerHTML = `
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="15" y1="9" x2="9" y2="15"></line>
            <line x1="9" y1="9" x2="15" y2="15"></line>
        `;
        resultIcon.classList.add('invalid');
        resultIcon.classList.remove('valid');
    }
}

//función principal de validación
function validatePassword(password) {
    if (!password) {
        tokenizedSection.classList.add('hidden');
        resultSection.classList.add('hidden');
        return;
    }

    //tokenizar la contraseña
    const tokens = tokenizePassword(password);
    tokenizedValue.textContent = tokens;
    tokenizedSection.classList.remove('hidden');

    //verificar caracteres no válidos
    if (tokens.includes('?')) {
        showResult(false, 'Inválida', 'La contraseña contiene caracteres no permitidos', 0);
        return;
    }

    //verificar que empiece con mayúscula
    if (!/^[A-Z]/.test(password)) {
        showResult(false, 'Inválida', 'Debe comenzar con una letra mayúscula', 0);
        return;
    }

    //extraer características de la contraseña
    const length = password.length;
    const digitCount = countMatches(password, /[0-9]/g);
    const symbolCount = countMatches(password, /[@#$%&!]/g);
    const hasLowercase = /[a-z]/.test(password);
    const endsWithDigit = /[0-9]$/.test(password);
    const hasConsecutiveSymbols = /[@#$%&!]{2,}/.test(password);

    //validar categoría: Muy Fuerte
    if (length >= 8 && hasLowercase && digitCount >= 2 && symbolCount >= 2 && 
        !endsWithDigit && !hasConsecutiveSymbols) {
        showResult(true, 'Muy Fuerte', '¡Excelente! Contraseña muy segura', 5);
        return;
    }

    //validar categoría: Fuerte
    if (length >= 8 && hasLowercase && digitCount === 2 && symbolCount === 2) {
        showResult(true, 'Fuerte', 'Contraseña segura', 4);
        return;
    }

    //validar categoría: Normal
    if (length === 8 && hasLowercase && digitCount === 1 && symbolCount === 1) {
        showResult(true, 'Normal', 'Contraseña aceptable', 3);
        return;
    }

    //validar categoría: Débil
    if (length >= 6 && hasLowercase && digitCount === 1 && symbolCount === 0) {
        showResult(true, 'Débil', 'Contraseña poco segura', 2);
        return;
    }

    //validar categoría: Muy Débil
    if (length >= 6 && digitCount === 0 && symbolCount === 0) {
        const onlyUpperLower = /^[A-Za-z]+$/.test(password);
        if (onlyUpperLower) {
            showResult(true, 'Muy Débil', 'Contraseña muy poco segura', 1);
            return;
        }
    }

    //no cumple ninguna categoría
    showResult(false, 'Inválida', 'No cumple con ninguna categoría del lenguaje Lp', 0);
}

//función para mostrar el resultado
function showResult(isValid, category, message, strength) {
    resultSection.classList.remove('hidden');
    
    //actualizar clases de la sección de resultado
    if (isValid) {
        resultSection.classList.add('valid');
        resultSection.classList.remove('invalid');
    } else {
        resultSection.classList.add('invalid');
        resultSection.classList.remove('valid');
    }

    //actualizar ícono
    updateResultIcon(isValid);

    //actualizar categoría
    resultCategory.textContent = category;
    resultCategory.className = 'result-category';
    
    const categoryClass = {
        'Muy Débil': 'very-weak',
        'Débil': 'weak',
        'Normal': 'normal',
        'Fuerte': 'strong',
        'Muy Fuerte': 'very-strong',
        'Inválida': 'invalid'
    };
    
    resultCategory.classList.add(categoryClass[category]);
    //actualizar mensaje
    resultMessage.textContent = message;
    //actualizar barra de fortaleza
    updateStrengthBar(strength);
}

//event listener para el input
passwordInput.addEventListener('input', (e) => {
    validatePassword(e.target.value);
});