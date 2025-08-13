const { sumArray, countWords, findMax, isDivisible }= require('../js/main.js');


// Tests para sumArray
describe('sumArray', () => {
    test('debe sumar un arreglo de números positivos', () => {
        expect(sumArray([1, 2, 3, 4])).toBe(10);
    });

    test('debe sumar un arreglo de números negativos', () => {
        expect(sumArray([-1, -2, -3, -4])).toBe(-10);
    });

    test('debe retornar 0 para un arreglo vacío', () => {
        expect(sumArray([])).toBe(0);
    });

    test('debe sumar correctamente un arreglo que incluye 0', () => {
        expect(sumArray([5, -5, 0, 10])).toBe(10);
    });
});

// Tests para countWords
describe('countWords', () => {
    test('debe contar las palabras en una cadena de texto normal', () => {
        expect(countWords('Esto es una prueba')).toBe(4);
    });

    test('debe manejar espacios al inicio y final', () => {
        expect(countWords('  con espacios  ')).toBe(2);
    });

    test('debe retornar 0 para una cadena vacía', () => {
        expect(countWords('')).toBe(0);
    });

    test('debe manejar espacios consecutivos entre palabras', () => {
        expect(countWords('palabras  con   espacios    extras')).toBe(4);
    });
});

// Tests para findMax
describe('findMax', () => {
    test('debe encontrar el número más grande en un arreglo de positivos', () => {
        expect(findMax([1, 9, 3, 5])).toBe(9);
    });

    test('debe encontrar el número más grande en un arreglo de negativos', () => {
        expect(findMax([-1, -9, -3, -5])).toBe(-1);
    });

    test('debe retornar null para un arreglo vacío', () => {
        expect(findMax([])).toBeNull();
    });

    test('debe manejar un arreglo donde todos los números son iguales', () => {
        expect(findMax([3, 3, 3, 3])).toBe(3);
    });
});

// Tests para isDivisible
describe('isDivisible', () => {
    test('debe retornar true para números divisibles', () => {
        expect(isDivisible(10, 5)).toBe(true);
    });

    test('debe retornar false para números no divisibles', () => {
        expect(isDivisible(10, 3)).toBe(false);
    });

    test('debe retornar un mensaje de error si el divisor es 0', () => {
        expect(isDivisible(10, 0)).toBe('No se puede dividir entre cero');
    });

    test('debe funcionar con números negativos como entrada', () => {
        expect(isDivisible(-10, 2)).toBe(true);
        expect(isDivisible(10, -2)).toBe(true);
        expect(isDivisible(-10, -5)).toBe(true);
    });
});

