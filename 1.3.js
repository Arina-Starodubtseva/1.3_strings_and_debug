//Отображение товара в корзине
console.log(" Задача 1");

const product = 'Печенье «Юбилейное», 1 кг';
const inBasket = true;
const quantity = 5;

if (inBasket) {
    console.log(`${quantity} x ${product}`);
}

//Кэшбек в зависимости от статуса
console.log(" Задача 2");

let accountStatus = 'premium';
let username = 'Vova';
let cashbackPercentage;

let displayStatus = 'regular'; 

switch (accountStatus) {
    case 'extended':
        cashbackPercentage = 15;
        displayStatus = 'extended';
        break;
    case 'premium':
        cashbackPercentage = 20;
        displayStatus = 'premium';
        break;
    case 'vip':
        cashbackPercentage = 30;
        displayStatus = 'vip';
        break;
    default:
        cashbackPercentage = 10;
        displayStatus = 'regular';
        break;
}

console.log(`${username}  | ${displayStatus} аккаунт`);
console.log(`Вы получаете ${cashbackPercentage} % с покупок на бонусный счёт`);

//Поиск и исправление ошибок

let user = 'Killer2001';
if ((user === 'admin')) {
    console.log("Привет, админ!\n Проверь нет ли жалоб от пользователей!");
} else {
    console.log('Здравствуйте ' + user + '! У нас новые поступления халвы!');
}

let newOrders = 6;
let errorOrders = 3;
// показываем сколько новых заказов, а сколько заказов с ошибкой
if (newOrders > errorOrders) {
    console.log('В магазине ' + newOrders + ' новых заказов (с ошибкой: ' + errorOrders + ')');
}

if (newOrders === errorOrders) {
    console.log('ВНИМАНИЕ! Что-то идет не так! Все новые заказы завершились ошибкой!');
}