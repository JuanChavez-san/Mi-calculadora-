const pantalla = document.querySelector('.pantalla');
const botones = document.querySelectorAll('.btn');

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        
        const valorApretado = boton.textContent;

        if (boton.id === 'c') {
            pantalla.textContent = '0';
            return;
        }

        if (boton.id === 'borrar') {
            if (pantalla.textContent.length === 1 || pantalla.textContent === "ERROR") {
                pantalla.textContent = '0';
            } else {
                pantalla.textContent = pantalla.textContent.slice(0, -1);
            }
            return;
        }

        if (boton.id === 'igual') {
            try {
                // Verificar si hay una expresión de porcentaje
                if (pantalla.textContent.includes('% de ')) {
                    const partes = pantalla.textContent.split('% de ');
                    if (partes.length === 2) {
                        const porcentaje = parseFloat(partes[0]);
                        const numero = parseFloat(partes[1]);
                        pantalla.textContent = (porcentaje / 100) * numero;
                        return;
                    }
                }
                
                let expresion = pantalla.textContent;
                // Reemplazar porcentajes simples (ej: 50% -> 0.5)
                expresion = expresion.replace(/(\d+(\.\d+)?)%/g, '($1/100)');
                pantalla.textContent = eval(expresion);
            } catch {
                pantalla.textContent = 'ERROR';
            }
            return;
        }

        if (boton.id === 'cuadrado') {
            const valorActual = parseFloat(pantalla.textContent);
            pantalla.textContent = valorActual * valorActual;
            return;
        }

        if (boton.id === 'raiz') {
            const valorActual = parseFloat(pantalla.textContent);
            if (valorActual < 0) {
                pantalla.textContent = 'ERROR';
            } else {
                pantalla.textContent = Math.sqrt(valorActual);
            }
            return;
        }

        
        if (boton.id === 'porcentaje') {
            if (pantalla.textContent === '0' || pantalla.textContent === 'ERROR') {
                pantalla.textContent = '% de ';
            } else {
                pantalla.textContent += '% de ';
            }
            return;
        }
        
        if (pantalla.textContent === '0' || pantalla.textContent === 'ERROR') {
            pantalla.textContent = valorApretado;
        } else {
            pantalla.textContent += valorApretado;
        }
    });
});