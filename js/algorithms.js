/* algorithms.js — Лаб 9, даалгавар 2: бэлэн функц (Math.max, reverse, split гэх мэт) ашиглаагүй */

function sumTo(n) {                       // 1 + 2 + ... + n
  let s = 0;
  for (let i = 1; i <= n; i++) s += i;
  return s;
}

function factorial(n) {                   // n!
  if (n < 0) return NaN;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}

function isPrime(n) {                     // анхны тоо эсэх
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++) if (n % i === 0) return false;
  return true;
}

function fizzBuzz(n) {                    // 1..n: 3-д Fizz, 5-д Buzz, хоёуланд FizzBuzz
  const out = [];
  for (let i = 1; i <= n; i++) {
    if (i % 15 === 0) out[out.length] = "FizzBuzz";
    else if (i % 3 === 0) out[out.length] = "Fizz";
    else if (i % 5 === 0) out[out.length] = "Buzz";
    else out[out.length] = i;
  }
  return out;
}

const VOWELS = "aeiouAEIOUаэиоуүөяюеёыАЭИОУҮӨЯЮЕЁЫ";   // латин + кирилл эгшиг
function countVowels(str) {
  let c = 0;
  for (let i = 0; i < str.length; i++)
    for (let j = 0; j < VOWELS.length; j++)
      if (str[i] === VOWELS[j]) { c++; break; }
  return c;
}

const UP = "ABCDEFGHIJKLMNOPQRSTUVWXYZАБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯӨҮ";
const LOW = "abcdefghijklmnopqrstuvwxyzабвгдеёжзийклмнопрстуфхцчшщъыьэюяөү";
function lowerChar(ch) {                  // үсгийг жижиг болгох (toLowerCase-гүй)
  for (let i = 0; i < UP.length; i++) if (ch === UP[i]) return LOW[i];
  return ch;
}
function isPalindrome(str) {              // том/жижиг үсэг, зайг тооцохгүй
  const a = [];
  for (let i = 0; i < str.length; i++) if (str[i] !== " ") a[a.length] = lowerChar(str[i]);
  for (let l = 0, r = a.length - 1; l < r; l++, r--) if (a[l] !== a[r]) return false;
  return true;
}

function maxOf(arr) {                     // массивын хамгийн их утга
  if (arr.length === 0) return undefined;
  let m = arr[0];
  for (let i = 1; i < arr.length; i++) if (arr[i] > m) m = arr[i];
  return m;
}

function digitSum(n) {                    // цифрүүдийн нийлбэр: 1234 -> 10
  if (n < 0) n = -n;
  let s = 0;
  while (n > 0) { s += n % 10; n = (n - (n % 10)) / 10; }
  return s;
}