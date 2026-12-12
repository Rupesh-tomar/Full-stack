let studentList = document.getElementById("studentList");
let result = document.getElementById("result");

studentList.addEventListener("click", function(event) {

    if (event.target.matches("li")) {

        result.textContent =   "You selected " + event.target.textContent;

    }

});