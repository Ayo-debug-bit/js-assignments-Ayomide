let fullName = "Ayomide Oluyemi"
let regexName = /^[A-Za-z]+$/
let result = regexName.test(fullName)


let phoneNumber = "08101082258"
let regexNumber = /^0\d{10}$/
let resultNumber = regexNumber.test(phoneNumber)


let universityName = "@bowen.edu"
let emailGeneration = result && resultNumber ? fullName.toLowerCase().split(" ").join("") + phoneNumber.slice(7) + universityName : "invalid email"
let isValid = result && resultNumber ? `your email is successful: ${emailGeneration}` : `invalid`
console.log(isValid)