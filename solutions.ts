// Problem 1 

const filterEvenNumbers=(numbers:number[])=>{
    const result = numbers.filter(number => number%2 === 0);
    console.log(result);
};

filterEvenNumbers([1, 2, 3, 4, 5, 6]);


// Problem 2 

const reverseString =(string:string)=>{
    const result = string.split("").reverse().join("");
    console.log(result);
};

reverseString("typescript");


// Problem 3 

type StringOrNumber = string | number;

const checkType =(input : StringOrNumber)=>{
    if(typeof input === "string"){
        console.log("String");
    }
    else if(typeof input === "number"){
        console.log("Number");
    }
};

checkType("Hello");
checkType(42);


// Problem 4 

const getProperty =<userObject>(user:userObject , userKey: keyof userObject)=>{
    console.log(user[userKey]);
};

const user = { id: 1, name: "John Doe", age: 21 };

getProperty(user, "name");



// Problem 5
interface Book {
    title: string;
    author:string;
    publishedYear: number;
};

const toggleReadStatus =(user:Book)=>{
    const result = {...user,isRead: true};
    console.log(result);
};

const myBook = { title: "TypeScript Guide", author: "Jane Doe", publishedYear: 2024 };
toggleReadStatus(myBook);


// Problem 6 
class Person {
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name = name;
        this.age = age;
    }
};

class Student extends Person{
    grade:string;

    constructor(name:string,age:number,grade:string){
        super(name,age);
        this.grade = grade;
    };

    getDetails(){
        console.log(`"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`);
    };
};

const student = new Student("Alice", 20, "A");
student.getDetails();



// Problem 7 
const getIntersection=(array1:number[],array2:number[])=>{

    let commonNumber:number[] =[];
    array1.map(number1 =>{
        const result =  array2.includes(number1)
        if(result === true){
        commonNumber.push(number1)
      }
    })
console.log(commonNumber);
};

getIntersection([1, 2, 3, 4, 5], [3, 4, 5, 6, 7])
