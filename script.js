
var days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
var menu = [
 ["Poha", "Rice", "Chapati"],
 ["Sandwich", "Paneer", "Roti"],
 ["Upma", "Dal", "Rice"],
 ["Idli", "Sambar", "Dosa"],
 ["Paratha", "Rajma", "Roti"],
 ["Pulao", "Kadhi", "Rice"],
 ["Special", "Thali", "Dessert"]
];


var allergen = {
 Chapati: "gluten",
 Sandwich: "gluten",
 Paneer: "dairy",
 Paratha: "gluten",
 Kadhi: "dairy"
};


function login() {
  
  window.location.href = "index.html";
}


function showMenu() {
 var day = document.getElementById("day").value;
 var index = days.indexOf(day);
 var items = menu[index];
 var output = "Menu for " + day + "<br>";
 for (var i = 0; i < items.length; i++) {
   output += items[i] + "<br>";
 }
 document.getElementById("result").innerHTML = output;
}


function filterMenu() {
 var day = document.getElementById("day").value;
 var index = days.indexOf(day);
 var items = menu[index];
 var selected = document.getElementById("allergy").value;
 var output = "Safe Food:<br>";
 for (var i = 0; i < items.length; i++) {
   var item = items[i];
   if (allergen[item] != selected) {
     output += item + "<br>";
   }
 }
 document.getElementById("result").innerHTML = output;
}


var feedbackList = [];
var count = 0;
function addFeedback() {
 var name = document.getElementById("name").value;
 var comment = document.getElementById("comment").value;
 if (name == "" || comment == "") {
   alert("Enter all fields");
   return;
 }
 feedbackList[count] = name + ": " + comment;
 count++;
 showFeedback();
}

function showFeedback() {
 var output = "";
 for (var i = 0; i < count; i++) {
   output += feedbackList[i] + "<br>";
 }
 document.getElementById("feedback").innerHTML = output;
}