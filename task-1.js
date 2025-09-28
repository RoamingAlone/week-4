function reverseArray(arr) {
    let ray = arr.length;
    let result = new Array(ray);
    for (let i = 0; i < ray; i++) {
        result[ray - 1 - i] = arr[i];
    }
    return result;
}