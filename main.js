

const multiplyArrow =(a, b) =>{
return a*b;
}

console.log(multiplyArrow(2,4));

const isEven = (number)=> {
if (number % 2 === 0) {
    console.log(true);
} else {
    console.log(false);
}};
isEven(5);
// 1.2 Функции
// Напиши функцию countVowels(str), которая считает количество гласных букв в строке. Протестируй на нескольких словах.
const countVowels = (str) => {
    let count = 0;
    const vowels = "aeiouAEIOU";

    for (let letter of str) {
        if (vowels.includes(letter)) {
            count++;
        }
    }

    return count;
};

console.log(countVowels("hello"));
// Напиши функцию reverseString(str), которая возвращает перевёрнутую строку. Например, reverseString("hello") вернёт "olleh".
//  Протестируй.
const reverseString=(str)=>{
    console.log(reverseString)
    return str.split("").reverse().join("");

}
 console.log(reverseString("hello"))

// Напиши функцию factorial(n), которая вычисляет факториал числа через цикл. Например, factorial(5) вернёт 120. Протестируй.
// Напиши функцию sumTo(n), которая возвращает сумму всех чисел от 1 до n. Например, sumTo(5) вернёт 15. Протестируй.
const sumTo=(n)=>{
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }
console.log(sum)
    return sum;
    
}
sumTo(5);
// Напиши функцию createProduct(name, price), которая возвращает объект вида { name, price, currency: "сом" }.
//  Выведи результат в консоль.

// Задание 2. Методы перебора массивов
// Дан массив товаров:
// const products = [
//   { name: "Ноутбук",   price: 45000, inStock: true  },
//   { name: "Мышь",      price: 800,   inStock: false },
//   { name: "Клавиатура", price: 2500, inStock: true  },
//   { name: "Монитор",   price: 15000, inStock: true  },
//   { name: "Наушники",  price: 3200,  inStock: false }
// ];
// Используя методы массива, выполни и выведи результат каждого пункта в консоль:
// Создай массив с названиями всех товаров (map).
// Создай массив только тех товаров, что есть в наличии — inStock: true (filter).
// Найди первый товар дороже 10000 (find).
// Посчитай суммарную стоимость всех товаров (reduce).
// Проверь, есть ли хотя бы один товар дешевле 1000 (some).Создай массив, где у каждого товара только название и цена, 
// без поля inStock (map + возврат объекта).
// Проверь, все ли товары дороже 500 (every).
// Найди индекс товара «Монитор» (findIndex).
// Отсортируй товары по цене по возрастанию (sort).
// Посчитай, сколько товаров есть в наличии (filter + length или reduce).
// Создай массив строк вида «Ноутбук — 45000 сом» (map).
// Найди самый дорогой товар (reduce).
// Посчитай суммарную стоимость только тех товаров, что есть в наличии (filter + reduce).
// Создай новый массив, где цена каждого товара уменьшена на 10% (map).
// Проверь, есть ли товар с названием «Клавиатура» (some).




// const students = [
//   { name: "Айгуль", grade: 85, active: true }, 
//   { name: "Бек", grade: 42, active: false }, 
//   { name: "Дана", grade: 91, active: true }, 
//   { name: "Эрлан", grade: 67, active: true }, 
//   { name: "Мария", grade: 38, active: false } 
// ];
// Создай массив имён всех студентов (map).
// Отбери студентов с оценкой выше 60 (filter).
// Найди первого студента с оценкой ниже 50 (find).
// Посчитай среднюю оценку по группе (reduce, затем делим на длину).
// Проверь, есть ли хотя бы один неактивный студент (some).
// Проверь, все ли студенты набрали больше 30 (every).
// Создай массив строк «Айгуль: 85 баллов» (map).
// Посчитай количество активных студентов (filter + length).
// Найди студента с самой высокой оценкой (reduce).
// Создай массив имён только активных студентов (filter + map).
// Задание 3. Деструктуризация, spread, rest
// 3.1 Деструктуризация
// Дан объект:
// const user = {
//   id: 1,
//   username: "coder_01",
//   address: { city: "Бишкек", street: "Чуй 120" }
// };
// Через деструктуризацию получи username и city (city вложен в address). Также через деструктуризацию получи country 
// со значением по умолчанию "Кыргызстан" — этого поля в объекте нет, должно подставиться значение по умолчанию.
// 3.2 Spread и rest
// С помощью rest напиши функцию average(...numbers), которая возвращает среднее арифметическое любого количества чисел.
// С помощью spread объедини массивы [1, 2, 3] и [4, 5, 6] в один и добавь в начало число 0.
// С помощью spread создай копию объекта user из 3.1, измени в копии username и убедись, что оригинал не изменился.
// Задание 4. JSON, LocalStorage, SessionStorage
// 4.1 JSON
// Дан объект:
// const settings = { theme: "dark", fontSize: 16, notifications: true };
// Преобразуй объект в JSON-строку (JSON.stringify) и выведи её в консоль.
// Преобразуй строку обратно в объект (JSON.parse) и выведи значение theme.
// 4.2 LocalStorage
// Сохрани объект settings в localStorage под ключом "settings" (помни, что хранить можно только строку — используй JSON.stringify).
// Прочитай значение обратно из localStorage и преобразуй его в объект (JSON.parse).
// Выведи в консоль значение fontSize из полученного объекта.
