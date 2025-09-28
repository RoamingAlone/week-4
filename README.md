# week-4-assignment
## [Task 1]: Reverse an Array (1.0 point)

Objective:
Write a JavaScript function that takes an array as input and returns a new array with the elements in reverse order.

Function Signature:

function reverseArray(arr) { }
Requirements:

The function must not modify the original array.
It should work with arrays containing numbers, strings, or mixed types.
DO NOT use any built-in array functions, write your native Javascript
Examples:

reverseArray([1, 2, 3]);        // Output: [3, 2, 1]
reverseArray(['a', 'b', 'c']);  // Output: ['c', 'b', 'a']
reverseArray([1, 'a', 2]);      // Output: [2, 'a', 1]
Verify it works:

Open Chrome and get into its Dev Tool console
Copy-and-Paste the whole function into the console and press "Enter"
Copy-and-Paste: reverseArray([1, 'a', 2]); and press "Enter"
Repeat the 3rd step by using different inputs to replace the [1, 'a', 2].
## [Task 2]: Filter Adults by Age (1.0 point)

Objective:
Write a JavaScript function that takes an array of objects representing people and returns an array of names of those who are 18 years old or older.

Function Signature:

function filterAdults(people) { }
Input Format:

people is an array of objects.
Each object contains the properties:
name (string)
age (number)
Requirements:

Only include people with age large than 18.
Return an array containing only the names of adults.
DO NOT use any built-in array functions, write your native Javascript
Example:


const people = [
  { name: "Alice", age: 17 },
  { name: "Bob", age: 22 },
  { name: "Charlie", age: 19 }
];

filterAdults(people);  // Output: ["Bob", "Charlie"]
Verify it works:

Open Chrome and get into its Dev Tool console.
Copy-and-Paste the whole function into the console and press "Enter".
Copy-and-Paste the const people defined in the Example and press "Enter".
Copy-and-Paste filterAdults(people); to the console and press "Enter".
## [Task 3]: Managing a Person List (2.0 point)

```
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>Sorted Person List</title>
    <script>
    let personArray = [];
    function addPerson() {...}
    function sortPersonsByAge() {...}
    function displayPersons() {...}
    function process() {
        addPerson();
        sortPersonsByAge();
        displayPersons();
    }
    </script>
  </head>
  <body>
    <header>
      <h1>To-Do List</h1>
    </header>
    <main>
      <input type="text" id="name" placeholder="name"><br />
      <input type="text" id="age" placeholder="age">
      <ul id="personList">
      </ul>
    </main>
  </body>
</html>
```
Use the above HTML as the base, implement the functionalies missed for the first three functions to manage a list of person. Each person has a name and age, and the functions should allow adding new person, sorting the list, and displaying it in the DOM.

### Function 1: addPerson() (0.7 point)

- Reads the values from two input fields:

name (text)
age (number)
- Creates a new person object: { name: "...", age: ... } - Adds the person object to a global array named personArray.
Requirements:

Only add when name is not empty and age is a positive number.
Example:

addPerson();
// personArray now contains: [{ name: "Alice", age: 22 }]
### Function 2: sortPersonsByAge() (0.7 point)

- Sorts the global personArray in ascending order by age.

Requirements:

DO NOT use any built-in array functions, write your native Javascript
Sorting should modify the array in place.
Example:

sortPersonsByAge();
// personArray after sorting: [{name:"Alice",age:22},{name:"Bob",age:30}]
### Function 3: displayPersons() (0.6 point)

- Clears the content of the <ul> element with id personList. - Adds each person from personArray as an <li> element. - Each <li> displays the personâ€™s name followed by age, e.g., "Alice (22)".

Requirements:

Use DOM manipulation methods like .createElement and .appendChild().
Ensure the <ul> is cleared before adding the updated list.
Example:

displayPersons();
 <ul id="personList">
   <li>Alice (22)</li>
   <li>Bob (30)</li>
 </ul>
Verify it works:

Open the HTML file in Chrome
Enter valid name, age
Open Chrome Dev Tool console and run process() in the Console tab
Repeat the 2nd and 3rd step a few time with different name/age, including a negetive age
The HTML page should display a list of person with ascending order by age
The data entered with negetive age should NOT be displayed