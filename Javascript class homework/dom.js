// 5 access method

//by id - getElementById()
let title = document.getElementById("main-title");
console.log(title);

//by class - getElementsByClassName
let text = document.getElementsByClassName("text");
console.log(text);

//by tag - getElmentsByTagName()
let witTag = document.getElementsByTagName('h5')
console.log(witTag)


//.querySelector() - select the first match
let firstH5 = document.querySelector("h5");
console.log(firstH5)


let firstText = document.querySelector(".text");
console.log(firstText)


//.querySelectorAll() 
let alltext = document.querySelectorAll("p");
console.log(alltext)


firstText.innerHTML = `<p> i have changed this from the dom.js </p>
<div> we also added this </div>`

alltext[1].textContent = `<p> i have changed this from the dom.js </p>
<div> we also added this </div>`

//eventListeners
// elementweselect.addEventListener("eventtype", callbackfunc);
// elementweselect.addEventListener("eventtype", () => { execute action here});
let firstAside = document.getElementById("firstAside");
let firstBtn = document.getElementById("firstBtn");


//method 1: inline arrow function callback
firstBtn.addEventListener("click", () => { 
    firstAside.innerHTML = "this changed after the click event;"
    firstAside.style.color = "orange";
})

//method 2 : named the callback function defined outside
let clickAlert = () =>{
    alert("you have clicked the button");
}
firstBtn.addEventListener("click", clickAlert);


let fullName = document.getElementById("fullname");
let email = document.getElementById("email");
let submitBtn = document.getElementById("submitBtn");
let output = document.getElementById("inputValue");

submitBtn.addEventListener("click", (event) =>{
    event.preventDefault(); // stop the page from reloading
    //read the value:
    let fullNameValue = fullName.value;
    let emailValue = email.value;

    console.log(fullNameValue, emailValue);

    // let output = document.getElementById("inputValue");
    // if(!output){
    //     output = document.createElement("div");
    //     output.id = "inputValue";
    //     document.body.appendChild(output);
    // }

    output.innerHTML = `
    <h3> Submitted information</h3>
    <p> Name : ${fullNameValue} </p>
    <p> Email: ${emailValue}</p>
    `
})






