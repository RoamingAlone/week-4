let personArray = [];

//function 1
function addPerson() {
  let name = document.getElementById("name").value;
  let ageStr = document.getElementById("age").value;
  let age = parseInt(ageStr, 10)

  if (name && !isNaN(age) && age > 0) {
    let person = { name: name, age: age };
    personArray[personArray.length] = person;
  }
}

//function 2
function sortPersonByAge() {
  let p = personArray.length;
  for (let i = 0; i < p - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < p; j++) {
      if (personArray[j].age < personArray[minIndex].age) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      let temp = personArray[i];
      personArray[i] = personArray[minIndex];
      personArray[minIndex] = temp;
    }
  }
}

//function 3
function displayPersons() {
    let ul = document.getElementById("personList");
    if (!ul) return;

    while (ul.firstChild) {
        ul.removeChild(ul.firstChild);
    }

    for (let i = 0; i < personArray.length; i++) {
        let person = personArray[i];
        let li = document.createElement("li");
        li.textContent = person.name + " (" + person.age + " years old)";
        ul.appendChild(li);
    }
}

function process() {
  addPerson();
  sortPersonByAge();
  displayPersons();
}