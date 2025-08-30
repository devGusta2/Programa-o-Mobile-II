let num = [1,2,3]
let nome = ["Samuel","Paulo","Matheus"];

console.log(num[1])

for(let i=0;i<nome.length; i++){
    console.log(nome[i])
}


num.forEach(function(num){
    console.log(num)
})

// let dobro = num.map(function(num){
//     return num *2;
// })

// console.log(dobro())
//adiciona
num.push(5)
console.log("Adicionando numero" + num)
 num.pop()
console.log("Retirando numero" + num)

num.shift()
console.log("Retirando numero primeiro numero" + num)