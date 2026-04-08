// Form validation + greeting
document.getElementById("form").addEventListener("submit", function(e){

e.preventDefault();

let name = document.getElementById("name").value;
let cls = document.getElementById("class").value;
let msg = document.getElementById("msg").value;

if(name=="" || cls=="" || msg==""){
alert("Fill all fields!");
return;
}

alert("Welcome, " + name + "!");
});

// Dark mode
function toggleMode(){
document.body.classList.toggle("dark");
}