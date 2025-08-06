class Student{
    fname : string = ''
    age : number = 0

    constructor(){
        console.log('DTI-SAU')
    }

    showInfo(){
        console.log(`Hi..${this.fname}`)
        console.log(`Your age${this.age}`)
    }
}

let ob1 = new Student()
let ob2 = new Student()

ob1.fname = 'ELLE'
ob1.age = 32
ob1.showInfo()
