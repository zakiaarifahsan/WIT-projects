// 13level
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