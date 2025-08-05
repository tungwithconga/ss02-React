function checkEndString(longStr, shortStr) {
    return longStr.endsWith(shortStr);
}

console.log(checkEndString("Hello world", "world")); 
console.log(checkEndString("Hello world", "hello")); 