let a = "15"
let b = "4"

console.log(`${a + b}, Vì giá trị của a và b là chuỗi nên khi cộng các chuỗi sẽ nối lại`)

let numA = Number(a)
let numB = Number(b)

console.log(`Tổng: ${numA + numB}`)
console.log(`Hiệu: ${numA - numB}`)
console.log(`Tích: ${numA * numB}`)
console.log(`Thương: ${numA / numB}`)
console.log(`Phần dư: ${numA % numB}`)

console.log(`a > b: ${Boolean(numA > numB)}`)
console.log(`a < b: ${Boolean(numA < numB)}`)
console.log(`a == b: ${Boolean(numA == numB)}`)
console.log(`a != b: ${Boolean(numA != numB)}`)
