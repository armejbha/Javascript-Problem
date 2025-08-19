
// Problem 1: Reverse a String

function reverseString(str) {
    return str.split('').reverse().join('')

}

// Problem 2: Count Vowels in a String

function vowelsCount(word) {
    const splitArr = word.split('');
    const vowels = ['a', 'e', 'i', 'o', 'u'];
    let count = 0;
    for (let alp of splitArr) {
        for (let vAlp of vowels) {
            if (alp === vAlp) {
                count++
            }
        }
    }
    return count;
}

// Problem 3: Check for Palindrome

function isPalindrome(str) {

    const original = str.replace(/[^a-zA-Z0-9]/g, '').toLowerCase();
    const reversed = original.split('').reverse().join('');

    return original === reversed
}

// Problem 4: Find the Maximum Number

function largestNumber(numbers) {
    let num = 0;
    for (let number of numbers) {
        if (number > num) {
            num = number;
        }
    }
    return num;
}


// Problem 5: Remove Duplicates from an Array

function duplicates(numbers) {
    let newArr = [];
    for (let number of numbers) {
        if (!newArr.includes(number)) {
            newArr.push(number);
        }
    }
    return newArr;
}

// Problem 6: Sum of All Numbers in an Array

function sum(numbers) {
    return numbers.reduce((acc, crr) => acc + crr, 0);
}

// Problem 7: Find Even Numbers in an Array

function evenNumber(numbers) {
    return numbers.filter(num => num % 2 === 0)
}

// Problem 8: Capitalize First Letter of Each Word

function letterCapitalize(sentence) {
    const arr = sentence.split(' ');
    const newArr = [];
    for (let singleWord of arr) {
        const upperCase = singleWord.charAt(0).toUpperCase() + singleWord.slice(1).toLowerCase();
        newArr.push(upperCase);
    }
    return newArr.join(' ')
}

// Problem 9: Find the Factorial of a Number


function factorial(n) {
    if (n === 0) return 1;
    let result = 1;
    for (let i = 1; i <= n; i++) {
        result = result * i;
    }
    return result;

}
//Problem 10: PingPong Challenge

function pingPong(n) {

    const arr = [];
    for (let i = 1; i <= n; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            arr.push("PingPong");
        } else if (i % 3 === 0) {
            arr.push("Ping");
        } else if (i % 5 === 0) {
            arr.push("Pong");
        } else {
            arr.push(i);
        }
    }

    return arr;


}

