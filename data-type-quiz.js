const readline= require('readline-sync');


let name = readline.question('What is your name:');
console.log('Welcome, '+ name);

let q1 = readline.question('What keyword do you use to declare a variable?: ');
let q2 = readline.question('Is "Hello" a string, boolean, or number data type: ');
let q3 = readline.question('True or False: "0" is a falsey value: ');
let q4 = readline.questionInt('Which is a Number data type? "5", true, 5: '); 
let q5 = readline.question('Is Boolean() a implicit or explicit data type?: ');

console.log( 'Answer Submission Below');
console.log('Q1:' + q1);
console.log('Q2:' + q2);
console.log('Q3:' + q3);
console.log('Q4:' + q4);
console.log('Q5:' + q5);
