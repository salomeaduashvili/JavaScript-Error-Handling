const prompt = require("prompt-sync")();
("use strict");

/*
1 დაწერეთ ფუნქცია, რომელიც პარამეტრად მიიღებს ობიექტს და დააბრუნებს 
მის name ფროფერთის მნიშვნელობას. თუ name ფროფერთი არ გააჩნია, დაარეთარნეთ 
null.,

1 Write a function that takes an object as a parameter and returns the value of its name property. If it does not have a name property, return
null.,
*/

function objName(obj) {
  if (obj.name) {
    return obj.name;
  } else return null;
}

let person = {
  age: 19,
};
console.log(objName(person));

let person2 = {
  name: "Lika",
  age: 29,
};

console.log(objName(person2));

/*
2 გადააწყეთ პირველი დავალება try/catch-ის გამოყენებით. თუ name ფროფერთი არ გააჩნია, 
გაისროლეთ ერორი და შემდეგ გაუმკლავდით.,

2 Refactor the first task using try/catch. If the name property is missing,
throw an error and then handle it.,
*/

function nameCheck(obj) {
  try {
    if (obj.name) {
      return obj.name;
    } else {
      throw new Error("There is no name property");
    }
  } catch (error) {
    console.log(error.message);
    return null;
  }
}

console.log(nameCheck(person));

/*
3.დაწერეთ ფუნქცია, რომელიც იღებს ორ რიცხვს პარამეტრებად და ცდილობს მათ გაყოფას. 
თუ რომელიმე რიცხვის ტიპის არაა, გაისროლეთ ერორი. ასევე გაუმკლავდით იმ შემთხვევასაც, 
როცა მეორე რიცხვი 0-ია (0-ზე გაყოფა არ შეიძლება).

3. Write a function that takes two numbers as parameters and tries to divide them.
If either of them is not of the same type as a number, throw an error. Also handle the case
when the second number is 0 (division by 0 is not possible).
*/

let x = Number(prompt("Enter the first number"));
let y = Number(prompt("Enter the second number"));

function devide(x, y) {
  try {
    if (y === 0) {
      throw new Error("You can't devide a number by 0");
    } else if (isNaN(x) || isNaN(y)) {
      throw new Error("X or Y is NaN");
    } else {
      console.log(x / y);
    }
  } catch (error) {
    console.log(error.message);
  }
}

devide(x, y);

/*
4 დაწერეთ ფუნქცია სახელად promptAge, რომელიც შეეკითხება მომხმარებელს თავის ასაკს და 
თუ არასწორად იქნება ასაკი შემოყვანილი, გაისვრის ერორს. ეს ფუნქცია გამოიძახეთ isAdult ფუნქციაში, 
რომელიც ადგენს არის თუ არა მომხმარებელი სრულწლოვანი. გამოიყენეთ try/catch ერორების 
გასამკლავებლად.

4 Write a function called promptAge that prompts the user for their age and
throws an error if the age is entered incorrectly. Call this function in the isAdult function,
which determines whether the user is an adult. Use try/catch to handle errors.
*/

function promptAge() {
  let age = Number(prompt("Enter your age: "));
  try {
    if (isNaN(age) || age <= 0 || age > 100) {
      throw new Error("Wrong input!");
    }
  } catch (error) {
    console.log(error.message);
  }
  return age;
}

function isAdult() {
  let age = promptAge();
  try {
    if (isNaN(age) || age <= 0 || age > 100) {
      throw new Error("wrong input!");
    } else if (age < 18) {
      throw new Error("User is not an adult!");
    } else {
      console.log("User is an adult");
    }
  } catch (error) {
    console.log(error.message);
  }
}

isAdult();

/*
5დაწერეთ ფუნქცია, რომელიც ცდილობს JSON სტრინგის პარსინგს (მაგალითად სტრინგად ჩაწერილ
ობიექტს გადაიყვანს ობიექტში). გამოიყენეთ try/catch იმ ქეისებისთვის, როცა JSON სტრინგი 
არავალიდურია

5Write a function that attempts to parse a JSON string (e.g., convert an object written as a string into an object). 
Use try/catch for cases where the JSON string is invalid.
 */

function parsingJson(str) {
  try {
    let obj = JSON.parse(str);

    console.log(obj);
  } catch (error) {
    console.log(error.message);
  }
}

parsingJson(`{"name":"Alex","age: 19}`);
parsingJson(`{"name":"Alex","age":"19"}`);

/*
6 დაწერეთ ფუნქცია, რომელიც აგზავნის რექვესთს GitHub-ის API-ზე და მოაქვს გითჰაბის იუზერის 
დატა. (მაგალითად: https://api.github.com/users/username). თუ სასურველი პასუხი 
ვერ მიიღეთ (როცა response.ok არის false), გაისროლეთ ერორი და გამკლავდით მას. გამოიყენეთ 
async/await სინტაქსი

6 Write a function that sends a request to the GitHub API and retrieves the GitHub user's
data. (For example: https://api.github.com/users/username). If you don't get the desired
response (when response.ok is false), throw an error and handle it. Use the
async/await syntax
*/

async function fetchGithub(username) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}`);
    if (!response.ok) {
      throw new Error("Request failed");
    }
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log(error.message);
  }
}

let userName = prompt("Enter users github username");

fetchGithub(userName);

/*
7 დავუშვათ, გაქვთ primitiveMultiply ფუნქცია, რომელიც შემთხვევათა 20 პროცენტში ამრავლებს ორ რიცხვს
და შემთხვევათა დანარჩენ 80 პროცენტში იწვევს MultiplicatorUnitFailure ტიპის გამონაკლისს.
დაწერეთ ფუნქცია, რომელიც ამ უხერხულ ფუნქციას შეფუთავს და უბრალოდ ცდილობს მანამ, სანამ გამოძახება არ დასრულდება,

რის შემდეგაც ის დააბრუნებს შედეგს.

დარწმუნდით, რომ მხოლოდ იმ გამონაკლისებს ამუშავებთ, რომელთა დამუშავებასაც ცდილობთ.

7 Say you have a function primitiveMultiply that in 20 percent of cases multiplies two numbers
and in the other 80 percent of cases raises an exception of type MultiplicatorUnitFailure. 
Write a function that wraps this clunky function and just keeps trying until a call succeeds, 
after which it returns the result.

Make sure you handle only the exceptions you are trying to handle.
class MultiplicatorUnitFailure extends Error {}

function primitiveMultiply(a, b) {
  if (Math.random() < 0.2) {
    return a * b;
  } else {
    throw new MultiplicatorUnitFailure("Klunk");
  }
}

function reliableMultiply(a, b) {
  // Your code here.
}

console.log(reliableMultiply(8, 8));
// → 64*/

class MultiplicatorUnitFailure extends Error {}

function primitiveMultiply(a, b) {
  if (Math.random() < 0.2) {
    return a * b;
  } else {
    throw new MultiplicatorUnitFailure("Klunk");
  }
}

function reliableMultiply(a, b) {
  while (true) {
    try {
      return primitiveMultiply(a, b);
    } catch (error) {
      if (error instanceof MultiplicatorUnitFailure) {
        continue;
      } else {
        throw error;
      }
    }
  }
}

console.log(reliableMultiply(8, 8));

/*
8 განვიხილოთ შემდეგი (საკმაოდ ხელოვნური) ობიექტი:
ეს არის ყუთი საკეტით. ყუთში არის მასივი, მაგრამ მისი გამოყენება მხოლოდ მაშინ შეგიძლიათ, როდესაც ყუთი
განბლოკილია. private _content თვისებაზე პირდაპირი წვდომა აკრძალულია.

დაწერეთ withBoxUnlocked ფუნქცია, რომელიც არგუმენტად იღებს ფუნქციის მნიშვნელობას, ხსნის
ყუთს, გაუშვებს ფუნქციას და შემდეგ უზრუნველყოფს, რომ ყუთი ხელახლა დაიბლოკოს დაბრუნებამდე,
მიუხედავად იმისა, ნორმალურად დააბრუნა თუ გამონაკლისი შექმნა არგუმენტის ფუნქციამ.
დამატებითი ინფორმაციისთვის, დარწმუნდით, რომ თუ withBoxUnlocked-ს გამოიძახებთ, როდესაც ყუთი უკვე განბლოკილია,
ყუთი განბლოკილი დარჩება.

8 Consider the following (rather contrived) object:
It is a box with a lock. There is an array in the box, but you can get at it only when the box 
is unlocked. Directly accessing the private _content property is forbidden.

Write a function called withBoxUnlocked that takes a function value as argument, unlocks
the box, runs the function, and then ensures that the box is locked again before returning, 
regardless of whether the argument function returned normally or threw an exception. 
For extra points, make sure that if you call withBoxUnlocked when the box is already unlocked, 
the box stays unlocked. 
*/

const box = {
  locked: true,
  unlock() {
    this.locked = false;
  },
  lock() {
    this.locked = true;
  },
  _content: [],
  get content() {
    if (this.locked) throw new Error("Locked!");
    return this._content;
  },
};

function withBoxUnlocked(body) {
  let locked = box.locked;
  if (!locked) {
    return body();
  }

  try {
    box.unlock();
    return body();
  } finally {
    if (locked) {
      box.lock();
    }
  }
}

withBoxUnlocked(function () {
  box.content.push("gold piece");
});

try {
  withBoxUnlocked(function () {
    throw new Error("Pirates on the horizon! Abort!");
  });
} catch (e) {
  console.log("Error raised: " + e);
}
console.log(box.locked);
console.log(box._content);
