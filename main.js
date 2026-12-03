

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
const reverseString=(str)=>{
    console.log(reverseString)
    return str.split("").reverse().join("");

}
 console.log(reverseString("hello"))

const factorial = (n) => {
    let result = 1;

    for (let i = 1; i <= n; i++) {
        result *= i;
    }

    return result;
};

console.log(factorial(5));

const sumTo=(n)=>{
    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum += i;
    }
console.log(sum)
    return sum;
    
}
sumTo(5);
const createProduct = (name, price) => {
    return {
        name: name,
        price: price,
        currency: "сом"
    };
};

console.log(createProduct("Кофе", 150));

const products = [
    { name: "Ноутбук", price: 45000, inStock: true },
    { name: "Мышь", price: 800, inStock: false },
    { name: "Клавиатура", price: 2500, inStock: true },
    { name: "Монитор", price: 15000, inStock: true },
    { name: "Наушники", price: 3200, inStock: false }
];


const names = products.map(item => item.name);

console.log(names);

const available = products.filter(item => item.inStock === true);

console.log(available);

const expensive = products.find(item => item.price > 10000);

console.log(expensive);

const totalPrice = products.reduce((sum, item) => sum + item.price, 0);

console.log(totalPrice);

const cheap = products.some(item => item.price < 1000);

console.log(cheap);

const newProducts = products.map(item => ({
    name: item.name,
    price: item.price
}));

console.log(newProducts);

const allExpensive = products.every(item => item.price > 500);

console.log(allExpensive); 

const monitorIndex = products.findIndex(item => item.name === "Монитор");

console.log(monitorIndex);

const sortedProducts = [...products].sort((a, b) => a.price - b.price);

console.log(sortedProducts);

const stockCount = products.filter(item => item.inStock === true).length;

console.log(stockCount);

const productStrings = products.map(item => `${item.name} — ${item.price} сом`);

console.log(productStrings);

const maxPrice = products.reduce((max, item) => 
    item.price > max.price ? item : max
);

console.log(maxPrice);

const stockPrice = products
    .filter(item => item.inStock === true)
    .reduce((sum, item) => sum + item.price, 0);

console.log(stockPrice); 

const discountProducts = products.map(item => ({
    ...item,
    price: item.price * 0.9
}));

console.log(discountProducts);

const keyboard = products.some(item => item.name === "Клавиатура");

console.log(keyboard); 



const students = [
    { name: "Айгуль", grade: 85, active: true },
    { name: "Бек", grade: 42, active: false },
    { name: "Дана", grade: 91, active: true },
    { name: "Эрлан", grade: 67, active: true },
    { name: "Мария", grade: 38, active: false }
];

const studentNames = students.map(item => item.name);

console.log(studentNames);

const goodStudents = students.filter(item => item.grade > 60);

console.log(goodStudents);

const lowGrade = students.find(item => item.grade < 50);

console.log(lowGrade);

const averageGrade = students.reduce((sum, item) => sum + item.grade, 0) / students.length;

console.log(averageGrade); 

const inactive = students.some(item => item.active === false);

console.log(inactive); 

const allPassed = students.every(item => item.grade > 30);

console.log(allPassed); 

const studentStrings = students.map(item => `${item.name}: ${item.grade} баллов`);

console.log(studentStrings);

const activeCount = students.filter(item => item.active === true).length;

console.log(activeCount); 

const bestStudent = students.reduce((max, item) =>
    item.grade > max.grade ? item : max
);

console.log(bestStudent);

const activeNames = students
    .filter(item => item.active === true)
    .map(item => item.name);

console.log(activeNames);



const user = {
    id: 1,
    username: "coder_01",
    address: {
        city: "Бишкек",
        street: "Чуй 120"
    }
};
const {
    username,
    address: { city },
    country = "Кыргызстан"
} = user;

console.log(username); 
console.log(city);     
console.log(country); 
const average = (...numbers) => {
    const sum = numbers.reduce((a, b) => a + b, 0);

    return sum / numbers.length;
};

console.log(average(10, 20, 30)); 
console.log(average(2, 4, 6, 8)); 
const array1 = [1, 2, 3];
const array2 = [4, 5, 6];

const newArray = [0, ...array1, ...array2];

console.log(newArray);
const newUser = {
    ...user,
    username: "coder_02"
};

console.log(user);
console.log(newUser);



const settings = {
    theme: "dark",
    fontSize: 16,
    notifications: true
};

const jsonSettings = JSON.stringify(settings);

console.log(jsonSettings);

const parsedSettings = JSON.parse(jsonSettings);

console.log(parsedSettings.theme);
localStorage.setItem("settings", JSON.stringify(settings));

const savedSettings = JSON.parse(localStorage.getItem("settings"));

console.log(savedSettings);
console.log(savedSettings.fontSize);