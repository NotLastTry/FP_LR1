// Лабораторная работа 1
// Основы JS для функционального программирования.

// Чистые функции.
// Возвращает новый массив, содержащий только чётные числа.
const getEvenNumbers = (numbers) =>
    numbers.filter(num => num % 2 === 0);

// Возвращает новый массив квадратов чисел.
const getSquares = (numbers) =>
    numbers.map(num => num ** 2);

// Возвращает новый массив объектов с указанным свойством.
const filterByProperty = (objects, propertyName) =>
    objects.filter(obj => propertyName in obj);

// Возвращает сумму чисел массива.
const getSum = (numbers) =>
    numbers.reduce((sum, num) => sum + num, 0);

// Функция высшего порядка.
// Применяет переданную функцию к каждому элементу массива.
const applyFunction = (fn, array) =>
    array.map(fn);

// Использование функций.
// Исходный массив чисел.
const numbers = [1, 2, 3, 4, 5, 6];

// Сумма квадратов всех чётных чисел.
const sumOfSquaresOfEvenNumbers = getSum(
    getSquares(
        getEvenNumbers(numbers)
    )
);

console.log('Сумма квадратов чётных чисел:', sumOfSquaresOfEvenNumbers);

// Исходный массив объектов.
const data = [
    { value: 10 },
    { value: 20 },
    { value: 30 },
    { value: 40 }
];

// Заданное пороговое значение.
const threshold = 20;

// Среднее арифметическое чисел больше заданного значения.
const averageOfValuesGreaterThan = (objects, limit) => {
    const filteredValues = objects
        .map(obj => obj.value)
        .filter(value => value > limit);

    return filteredValues.length === 0
        ? 0
        : getSum(filteredValues) / filteredValues.length;
};

console.log(
    'Среднее арифметическое значений больше порога:',
    averageOfValuesGreaterThan(data, threshold)
);
