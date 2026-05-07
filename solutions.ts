const filterEvenNumbers=(numbers:number[])=>{
    const result = numbers.filter(number => number%2 === 0);
    return result;
};




const reverseString =(string:string)=>{
    const result = string.split("").reverse().join("");
    return `"${result}"`
};


const checkType =(input : string | number)=>{
    if(typeof input === "string"){
        return `"String"`
    }
    else if(typeof input === "number"){
        return `"Number"`
    }
};



const getProperty =<userObject>(user:userObject , userKey: keyof userObject)=>{
    return (user[userKey]);
};



interface Book {
    title: string;
    author:string;
    publishedYear: number;
};

const toggleReadStatus =(user:Book)=>{
    const result = {...user,isRead: true};
    return result
};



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
        return `"Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}"`
    };
};




const getIntersection=(array1:number[],array2:number[])=>{

    let commonNumber:number[] =[];
    array1.map(number1 =>{
        const result =  array2.includes(number1)
        if(result === true){
        commonNumber.push(number1)
      }
    })
    return commonNumber
};

