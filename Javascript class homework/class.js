//class blueprint template

class Mammal{
    constructor(name, age, gender, type){
    this._name = name;    //_ is a convention meaning: treat as internal/private
    this._age = age;
    this._gender = gender;
    this._type = type;

    }

    //instance method: every instance can call this
    introduce(){
        return `
        <h2> Mammal Introduction</h2>
        <p> Name: ${this._name}</p>
        <p> Age: ${this._age}</p>
        <p> Gender: ${this._gender}</p>
        <p> Type: ${this._type}</p>
        `
    };

    //static method : belongs to the class itself
    static category(){
        return "Mammals are warn blooded animals"
    }
}
//creating an instance with "new" keyword
const tiger = new Mammal("Tiger", 5, "F", "cat");
console.log(tiger.introduce())

//subclass - using "extends"
class Human extends Mammal{
    constructor(name, age, gender, country= "Canada"){
        //super keyword, pass information back to the parent class

        super(name, age, gender, "Human");
        //add property unique to human 
        this._country = country;
    }
    //method overriding
    introduce(){
        return `
        <h2> Human Introduction</h2>
        <p> Name: ${this._name}</p>
        <p> Age: ${this._age}</p>
        <p> Gender: ${this._gender}</p>
        <p> Type: ${this._type}</p>
        <p> Country: ${this._country}</p>
        <p> this class is the subclass of the mammals</p>
        `
    };
}

const Zakia = new Human("zakia", 25, "F", "saudi");
console.log(Zakia.introduce())

document.body.innerHTML += Zakia.introduce()