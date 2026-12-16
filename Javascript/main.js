// // 13level
// // PictureInPictureEventpoints
// // - 7888 +
// // console.log('hello world');
// // datatype - primitive data types vs object types:
// // strings, number, (64-bit floating points value), boolean, undefined, null, bigint,symbol
// // object type: object, array,function, map, set, get...


// // let x = 1.33;
// // let y = 3;
// // console.log(typeof x, typeof y);

// // // var, let, const,
// // var:reassigne and redeclare the value
// // var favColor = 'blue';
// // favColor = 'green';
// // var favColor = 'pink';

// // console.log(favColor);

// // // let: allow reassign, not assign redeclare
// let favNum = 4;
// favNum= 3;
// // let favNum = 4; //giving error SyntaxError: Identifier 'favNum' has already been declared
// // console.log(favNum);

// // const: not allowed to reassign or redeclare
// const pi = 3.1415;
// // pi = 3.15; //not allowed the reassign TypeError: Assignment to constant variable.
// // const pi = 3.1415; // SyntaxError: Identifier 'pi' has already been declared
// // console.log(pi);

// const witStudents = {
//     name: 'chia',
//     age: 6, 
// }

// witStudents.lesson = 'Javascript'; //add lesson: javascript

// witStudents.age = 7;  //update age
// delete witStudents.age //del the item from the object


// // console.log(witStudents);

// //scope: global, function and block
// let teacherName = 'Zakia'; // global scope

// function studentName(){
//     let surName = 'Arif'; // function scope, locked inside
//     let firstName = 'Chia';

//     // console.log(firstName);
//     // console.log(teacherName)
// }
// // console.log(firstName); //error surName not defined
// studentName();

// //block scope {}

// let firstName2 = 'ikram';
// if (firstName2 === 'ikam'){
//     let secondName = 'annie';
//     firstName2 = 'abi';
//     // console.log(firstName2);
//     // console.log(secondName);

// }
// // console.log(secondName); //ReferenceError: secondName is not defined


// function numberForWit (){
//     let age = 12;
//     for (let i = 0; i < 4; i++){
//         let luckyNum  = age + 4; //block Scope
//         var unluckyNum = age - 4; // function scope: use var will ignore {} and leaks out of the  {}

//     }
//     // console.log(unluckyNum);
//     // console.log(luckyNum);  ReferenceError: luckyNum is not defined
// }

// numberForWit();
// console.log(luckyNum);  ReferenceError: luckyNum is not defined
// task 1
// task one

// var total = 20;

// function foo() {

//   total = total + 5; 

//   return total;

// }

// function bar(x) {

//   var total = 2; 

//   return x + total;

// }

// console.log(bar(foo()));

// console.log(total);

// // task two

// var x = 1;

// function foo() {

//   var x = 4;

//   return x + bar();

// }

// function bar() {

//   console.log(x);

//   return x + 2;

// }

// console.log(foo());

// console.log(x);

// assignment operator
// let newNum = 10;
// newNum += 10;
// // string concatenation
// let strNum = '10';
// strNum += 4;
// console.log(strNum, typeof strNum);

// console.log('10' + 10 + 10);
// console.log(10+10+'10');
// console.log(`My new number is ${newNum}`);

//== and === : loose equality (do type coercion, so ignore the type here) and strict equality means in === it is checking the type and the value both. 
// console.log( 5 == '5', 5 === '5');
// console.log


// let conditionNum = 3.5;
// if (conditionNum % 2 === 0){
//     console.log('this is an even number');
// } else if (conditionNum %2 === 1){
//     console.log('this is an odd number');
// } else{
//      console.log('this is not a valid number');

// }

// let day ='Monday';

// switch(day){
//     case 'Monday':
//         console.log('start of the week');
//         break;
//     case 'Friday':
//         console.log('end of the week');
//         break;
//     default: 
//         console.log('is is just another day');
//         break;

    
// }
//ternary operator
// let isNum = true;
// let price = isNum ? 10 : 20;
// console.log(price);


// let conditionNum = 3.5;
// (conditionNum % 2 === 0)? console.log('this is an even number') : console.log('this is an odd number');

// let score = 85;
// let grade = score > 80 ? 'A' : score > 70 ? 'B' : 'F' ;
// console.log(grade)

// array - is a list of order that stored data []
// const myArray =['dounia', 'tian', 'adil', 1 ,true]
// console.log(myArray[0]) //[-1] js doesnot use negative index
// console.log(myArray[myArray.length-1])
// // .push( -add item to the end of the array)
// myArray.push('chia');
// console.log(myArray);

// //pop - delete the last one
// myArray.pop();

// console.log(myArray);
// //unshift() add item to the fron tof the array
// myArray.unshift('Zakia');
// console.log(myArray);
// //shift remove the item from the start of the array
// myArray.shift()
// console.log(myArray);



//splice, slice and delete

//splice : it will change the original array
let fruits = ['apple', 'banana','cherry'];

//replace at index 1, remove 1 item and add 1 item
//array.splice(index, deletecount and add new item)
// fruits.splice(1,1, "Mango");
// console.log(fruits);

// //splice
// fruits.splice(1,1)
// console.log(fruits);

// fruits.splice(1)  //del after 1 number
// console.log(fruits);

// fruits.splice(1,2)
// console.log(fruits);

// fruits.splice(1, "orange", 'watermelon')
// console.log(fruits)



//slice - it won't chnage the original array and negative works here
//array.slice(startIndex, endIndex(not included))

// let fruits2 = ['apple', 'orange','watermelon'];
// let citrus = fruits2.slice(1,2)
// console.log(fruits2)
// console.log(citrus)

// //delete
// delete fruits2[1]
// console.groupCollapsed(fruits2)
// console.log(fruits2.length)
// console.log(fruits2[1])

//fucntions
//1. function declaration

// function myWord(word){
//     console.log(`hi, your word is ${word}`)
// }

// myWord('friday')
// //2. function experession
// const makeitdouble = function(num){
//     return num *2;
// }

// console.log(makeitdouble(3))

// //3. function experession

// const makeithalf = (num) => {
//     console.log(num/2)
// }

// makeithalf(9)

// const simplehalf = (num ) => console.log(num/2)

// simplehalf(10)

// // object - a digital container that stores collection of key:value pair
// //properties/ methods

// const studentId = {
//     name: 'zakia', //properties
//     saymyName: function(){
//         return 'student name is ' + this.name
//     }
// }
// console.log(studentId.name)
// console.log(studentId.saymyName())

// // dot notation and bracket notation
// let car = {
//     brand: 'toyota',
//     color: 'blue',
//     'fuel type': 'hybrid',
// }

// console.log(car.brand)
// car.year = 2023;
// car.color = 'white';
// console.log(car['fuel type'])

// let whatIwanttoknow = 'brand';
// // console.log(car[whatIwanttoknow], car.color)

// for (let i = 0; i< 5; i++){
//     if (i === 1){
//        continue
//     } else if(i === 3){
//         break
//     }else{
//         console.log(i)
//     }
// }
// //for & for ...of 
// let fruits2 = ['apple', 'orange','watermelon'];
// for (let i = 0; i < fruits2.length; i++){
//     console.log(fruits2[i])
// }

// for (let fruit of fruits2){
//     console.log(fruit)
// }
// let car = {
//     brand: 'toyota',
//     color: 'blue',
//     'fuel type': 'hybrid',
// }

// for (let key in car){
//     console.log(`${key}: ${car[key]}`)
// }

// // while and do while

// let iInWhile = 0;
// while (iInWhile < 5) {
//     console.log(iInWhile);
//     iInWhile++;
// }

// let iInDoWhile = 0;
// do {
//     console.log("do while...");
//     console.log(iInDoWhile);
//     iInDoWhile++;
// } while (iInDoWhile < 5);

// callback func and higher-order func

// callback: a function passed as an argument to another function, intended to be called later
// higher-order func: 1. takes one or more functions as argument or 2. return a func as its result

// function callbackFunc() {
//     console.log("I am a callback func")
// }

// function higherOrderFunc(func) {
//     console.log("i am a higher order func")
//     func() // triggering the callback
// }

// higherOrderFunc(callbackFunc)
// function greet(name) {
//     return "hi! " + name;
// }

// function hof(callbackFunc) {
//     let firstname = "Chia";
//     let result = callbackFunc(firstname);
//     return result;
// }

// console.log(hof(greet));

// const getCert = (score, name) => {
//     console.log(`${name} passed with score: ${score}`)
// }
// const noCert = (score, name) => {
//     console.log(`${name} didn't passed with score: ${score}`)
// }

// function witFinal(score, name, passAction, failAction){
//     if (score >= 70){
//         passAction(score,name)
//     }else{
//         failAction(score, name)
//     }
// }

// witFinal(50, 'chia', getCert, noCert)
// witFinal(90, 'zakia', getCert, noCert)
// Arrays (Indexing & Array Methods)

// Exercise 2.1 — Playlist Manager

// Start with:

// javascript

// const playlist = ["Song A", "Song B", "Song C"];

// Perform these steps in order and console.log(playlist) at the end:

// Add "Song D" to the end of the array.

// Add "Intro" to the beginning of the array.
// Remove the last song from the array.
// Use .splice() to replace "Song B" with "Song B (Remix)".
// Use .slice() to create a new array topTwo containing only the first 2 songs (without changing playlist).
 
// Exercise 2.2 — Predict the Output (No Running First!)

// Before running this code in Node, predict what each line will print:

// javascript

// const pets = ["dog", "cat", "bird"];

// console.log(pets.length);

// console.log(pets[-1]);

// console.log(pets[pets.length - 1]);

// console.log(pets[5]);

// separation of concerns
// reusability
// composability
// flexibility

// forEach(), map(), filter(), reduce()

let fruits2 = ["apple", "orange", "watermelon"];

fruits2.forEach((fruit) => console.log(`I like to eat ${fruit}`));

let scores = [50, 80, 90];

const bonusScore = scores.map((socre) => socre + 10);

console.log(bonusScore);

const passed = scores.filter((score) => score >= 60);

console.log(passed);

const totalScore = scores.reduce((sum, current) => sum + current, 0);

console.log(totalScore);
// 

// Predict the Output (No Running First!)

let x = 3;

function transform(numbers) {

  let x = 2; // Shadows outer x = 3 inside transform()!

  return numbers

    .filter((num) => num > x) // Keep > 2 -> [3, 4]

    .map((num) => num * x); // Multiply by 2 -> [6, 8]

}

console.log(transform([1, 2, 3, 4])); // Output 1: ?

console.log(x); // Output 2: ?

 

//  Predict the Output (No Running First!)

let total = 10;

function calculate(numbers) {

  const result = numbers.filter((num) => num > 2); // [3, 5]

  result.forEach((num) => {

    total += num; // No 'let total' inside -> modifies OUTER total!

  });

  return result;

}

console.log(calculate([1, 3, 5])); // Output 1: ?

console.log(total); // Output 2: ?