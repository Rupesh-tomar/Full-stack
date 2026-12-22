

function Student() {
  let fee = 5000;
  let months = 3;

  let state = true;
  return (
    <>
      <StudentPersonalDetials />
      <StudentPhoto />
      <StudentMarks />
      <div className="border m-20">
        <div>Student Detials</div>
        <p>Name : Student Name</p>
        <p>Course : WebDevlopment</p>
        <p>Institute : RST</p>
        <img src={userImg} alt="" />

        <p>fee: {fee * months} </p>

        <button disabled={state}>show result</button>
      </div>
    </>
  );
}

export default Student;