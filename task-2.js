function filterAdults(people) {
    let result = [];
    let j = 0;
    for (let i = 0; i < people.length; i++) {
        let person = people[i];
        if (person && typeof person.age === 'number' && person.age >= 18 && typeof person.name === 'string') {
            result[j] = person.name;
            j++;
        }
    }
    return result;
}