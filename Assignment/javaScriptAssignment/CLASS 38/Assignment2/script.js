let showbtn = document.getElementById("showbtn");
let stopbtn = document.getElementById("btnstop");
let message = document.getElementById("message");

function showNotification(){
    message.innerText="shownotification button clicked";
}

showbtn.addEventListener("click",showNotification);

stopbtn.addEventListener("click",function(){
    showbtn.removeEventListener("click",showNotification)
});



let showBtn = document.getElementById("showBtn");
let disableBtn = document.getElementById("disableBtn");
let message2 = document.getElementById("message2");


function showCourseMessage() {
    message2.innerText = "Welcome to the RICR course portal!";
}

showBtn.addEventListener("click", showCourseMessage);

disableBtn.addEventListener("click", function() {

    showBtn.removeEventListener("click", showCourseMessage);

    message2.innerText = "Course message listener disabled.";

});
