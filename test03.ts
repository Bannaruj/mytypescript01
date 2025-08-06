let data1 : number
data1 = 20
let data2 : string
data2 = 'a'
data2 = 'b'
data2 = 'c'
let data3 : boolean
data3 = true
data3 = false

let data4 : string[] = []
data4[0] = 'x'
data4[1] = 'y'
data4[2] = 'z'
data4[3] = 'alpha'

let data5: (string | number | boolean ) [] = []
data5[0] = 'Hello...'
data5[1] = 111
data5[2] = 222
data5[3] = 333
data5[4] = 'Hee'
data5[4] = true

let data6 : number[] = [10, 20, 30, 40, 50]

let data7 : {
    name : string,
    age : number,
    salary: number,
}

data7 = {
    name :  'toi',
    age : 20,
    salary : 300.00
}

console.log(data7.name)
console.log(data7.age)
console.log(data7.salary)