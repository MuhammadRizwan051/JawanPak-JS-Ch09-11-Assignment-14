// let cityName = prompt('Your City Name :')

// if (cityName == "Karachi") {
//     console.log("Welcome to city of lights");
// }



// let gender = prompt('Your Gender Please :')

// if (gender == 'male') {
//     console.log("Good Morning Sir");
// }
// else {
//     console.log("Good Morning Ma'am");
// }



// let colorOfTrafficSignal = prompt('Any 1 color of Road Traffic Signal')

// if (colorOfTrafficSignal == 'red') {
//     console.log("Must Stop");
// } 
// else if(colorOfTrafficSignal == 'yellow') {
//     console.log("Ready to Move");
// } 
// else if(colorOfTrafficSignal == 'green') {
//     console.log("Move now");
// } 
// else {
//     console.log("Wrong Input !");
// }




// let fuel = prompt('Your remaining Fuel in Car')
// if (fuel < 0.25) {
//     console.log("Please refill the fuel in your Car");
// }





// var a = 4;
// if (++a === 5) {
//     alert("given condition for variable a is true")
// }

// var b = 82;
// if (b++ === 83) {
//     alert("given condition for variable b is true")
// }

// var c = 12;
// if (c++ === 13) {
//     alert("condition 1 is true");
// }



// let obtainedMarks = prompt("Your Obtained Marks in 3 Subjects")
// let totalMarks = prompt("Your Total Marks")
// let percentage = obtainedMarks / totalMarks * 100
// let grade;
// let remarks;

// if (percentage >= 80 && percentage < 100) {
//     grade = 'A-one'
//     remarks = 'Excellent'
//     console.log(`Total Marks: ${totalMarks} \nMarks Obtained: ${obtainedMarks}/${totalMarks} \nPercentage: ${percentage}% \nGrade: ${grade} \nRemarks: ${remarks}`)
// }
// else if (percentage >= 70 && percentage < 80) {
//     grade = 'A'
//     remarks = 'Good'
//     console.log(`Total Marks: ${totalMarks} \nMarks Obtained: ${obtainedMarks}/${totalMarks} \nPercentage: ${percentage}% \nGrade: ${grade} \nRemarks: ${remarks}`)
// }
// else if (percentage >= 60 && percentage < 70) {
//     grade = 'B'
//     remarks = 'You need to improve'
//     console.log(`Total Marks: ${totalMarks} \nMarks Obtained: ${obtainedMarks}/${totalMarks} \nPercentage: ${percentage}% \nGrade: ${grade} \nRemarks: ${remarks}`)
// }
// else if (percentage < 60 && percentage >= 1) {
//     grade = 'Fail'
//     remarks = 'Sorry'
//     console.log(`Total Marks: ${totalMarks} \nMarks Obtained: ${obtainedMarks}/${totalMarks} \nPercentage: ${percentage}% \nGrade: ${grade} \nRemarks: ${remarks}`)
// }
// else if (percentage >= 100 || percentage < 1) {
//     console.log("Wrong Input");
// }




// TASK 07

// let secret_Num = 5
// let guess_Num = +prompt('Please! Guess the Secret Number')

// if (guess_Num == secret_Num) {
//     console.log('Bingo! Correct answer');
// }
// else if (guess_Num + 1 == secret_Num) {
//     console.log(guess_Num);
//     console.log('Close enough to the correct answer.');
// }
// else {
//     console.log(guess_Num);
// }



// TASK 08

// let num = prompt('Enter any number')
// if (num % 3 == 0) {
//     console.log('Number is exactly by 3');
// }


// TASK 09

// let num = prompt('Enter any number')

// if (num % 2 == 0) {
//     console.log('Even Number');
// }
// else {
//     console.log('Odd Number');
// }



// TASK 10

// let temp = prompt('Enter your area Tmperature')

// if (temp > 40) {
//     console.log('It is too hot outside.');
// }
// else if (temp > 30) {
//     console.log('The Weather today is Normal.');
// }
// else if (temp > 20) {
//     console.log('Today’s Weather is cool.');
// }
// else if (temp > 10) {
//     console.log('OMG! Today’s weather is so Cool.');
// }
// else {
//     console.log('Please write correct input');
// }


// TASK 11

// let num1 = +prompt('Enter Fisrt Num')
// let num2 = +prompt('Enter Second Num')
// let opr = prompt('Which operation do you want to perform', '+,-,*,/,%')
// let result;

// if(opr == '+') {
//     result = num1 + num2
//     console.log(result);
// }
// else if(opr == '-') {
//     result = num1 - num2
//     console.log(result);
// }
// else if(opr == '*') {
//     result = num1 * num2
//     console.log(result);
// }
// else if(opr == '/') {
//     result = num1 / num2
//     console.log(result);
// }
// else if(opr == '%') {
//     result = num1 % num2
//     console.log(result);
// }