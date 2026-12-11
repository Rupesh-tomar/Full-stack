let viewpofile = document.getElementById("viewBtn");
let viewcourse = document.getElementById("couseBtn");
let viewAttendance = document.getElementById("Attenbtn");
let message = document.getElementById("message");
function viewProfile()
{
    message.innerText="viewProfile Succefully";
}

viewpofile.addEventListener("click", viewProfile );

viewcourse.addEventListener("click",()=>{
    message.innerText="viewCourse Succefully" ;
});

viewAttendance.addEventListener("click",function (){
    message.innerText="Marked Attendance";
}, {once:true});

let claim = document.getElementById("btnClaim");
let course= document.getElementById("btncourse");
let messagebtn=document.getElementById("btnmessage");

claim.addEventListener("click",()=>{
    messagebtn.innerText="Offer claimed successfully!";
},{once:true})

course.addEventListener("click",function(){
    task1.innerText="Course task completed.";
})

course.addEventListener("click",function(){
    task2.innerText="Progress updated successfully.";
})