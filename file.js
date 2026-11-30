// TODO: Create a function called sum. The function will take in a parameter andcalculate all the numbers from 0 -> the parameter. You must check if the parameterisan integer first before any calculation is made. If the parameter is not a number, return a message stating, “The value passed is not a number”. You are NOT allowedtouse methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)). Makesureto test your code effectively.

function sum(n) {
  if (typeof n !== "number" || n % 1 !== 0 || isNaN(n)) {
    return "The value passed is not a number";
  }
  let total = 0;
  if (n >= 0) {
    for (let i = 0; i <= n; i++) {
      total += i;
    }
  } else {

    for (let i = 0; i >= n; i--) {
      total += i;
    }
  }

  return total;
}
function factorial(n) {
  let result = 1;
 
  for (let i = n; i >= 1; i--) {
    result *= i;
  }

  console.log(result);
  return result;
}
  console.log(result)
  // TODO: Create a function called funkyMath . If this function is calledwith2arguments the function will subtract the first from the second. If the functionis calledwith 3 arguments it will add all 3 numbers together. If the function is calledwith4arguments it will add together argument 1 and 2 , 3 and 4 separately. Thendividethem accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25// TODO: Create a loop that will remove all the odd numbers fromthe array andaddthem to a new array. Use the current array [1, 2 , 33, 45, 6,44]. Bonus: Make sure to arrange them from smallest to biggest.()
// TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car
// TODO: Create and add a new property and value of ‘favourite food’ to the object. // TODO: . Now delete the age property from the object.

function funkyMath(a, b, c, d) {
  
  if (arguments.length === 2) {
    return b - a;
  } else if (arguments.length === 3) {
    return a + b + c
  } else if (arguments.length === 4) {
    return (a + b) / (c + d)
  }
}

console.log("--- Testing funkyMath ---")
console.log(funkyMath(2, 10))
console.log(funkyMath(1, 2, 3))
console.log(funkyMath(8, 2, 3, 5))
let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];


for (let i = numbers.length - 1; i >= 0; i--) {
  if (numbers[i] % 2 !== 0) {
    
    let removed = numbers.splice(i, 1)[0]
    oddNumbers.push(removed)
  }
}

oddNumbers.sort((a, b) => a - b)

console.log("\n--- Testing Array Loop ---")
console.log("Remaining even numbers:", numbers)
console.log("Sorted odd numbers:", oddNumbers)
let me = {
  firstName: "Alex",
  lastName: "Smith",
  age: 25,
  favouriteColour: "Blue",
  dreamCar: "Porsche Sports Car"
};

me.favouriteFood = "Pizza";

delete me.age;

console.log("\n--- Testing Object 'me' ---");
console.log(me);



