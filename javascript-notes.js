// ============================================
// JavaScript Notes - Variables, If-Else, Loops
// ============================================

// ---------- 1. VARIABLES ----------
// var, let, aur const teeno se variable banate hain

var oldWay = "yeh purana tarika hai (avoid karo)";
let age = 25; // let - value change ho sakti hai
const name = "Pankaj"; // const - value ek baar set hone ke baad change nahi hoti

console.log(name + " ki age hai " + age);

age = 26; // let wali value update ho sakti hai
console.log("Naya age: " + age);

// name = "Raj"; // Yeh error dega kyunki const hai


// ---------- 2. IF-ELSE ----------
// Condition check karke decision lene ke liye

let marks = 75;

if (marks >= 90) {
  console.log("Grade: A+");
} else if (marks >= 75) {
  console.log("Grade: A");
} else if (marks >= 50) {
  console.log("Grade: B");
} else {
  console.log("Grade: Fail");
}

// Simple example: even ya odd number check karna
let num = 10;

if (num % 2 === 0) {
  console.log(num + " ek even number hai");
} else {
  console.log(num + " ek odd number hai");
}


// ---------- 3. FOR LOOP ----------
// Jab humein pata ho ki kitni baar repeat karna hai

for (let i = 1; i <= 5; i++) {
  console.log("For loop, count: " + i);
}

// Example: 1 se 10 tak ke numbers ka sum nikalna
let sum = 0;
for (let i = 1; i <= 10; i++) {
  sum = sum + i;
}
console.log("1 se 10 tak ka sum: " + sum);


// ---------- 4. WHILE LOOP ----------
// Jab condition true ho tab tak loop chalta rehta hai

let count = 1;
while (count <= 5) {
  console.log("While loop, count: " + count);
  count++; // count ko increment karna zaroori hai, warna infinite loop ban jayega
}

// Example: do-while loop (condition baad me check hoti hai, isliye loop kam se kam 1 baar zaroor chalta hai)
let x = 1;
do {
  console.log("Do-while loop, x: " + x);
  x++;
} while (x <= 3);
