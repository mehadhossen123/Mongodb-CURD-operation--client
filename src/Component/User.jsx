import React, { use, useState } from 'react';
import { Link } from 'react-router';

const User = ({ studentPromise }) => {
    const initialStudent=use(studentPromise)
    const [students,setStudents]=useState(initialStudent)
    console.log(initialStudent)
  const handleUserSend = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const email = e.target.email.value;
    console.log(name, email);

    //send user data to database by the server
    const newUser = { name, email };

    fetch("http://localhost:3000/student", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newUser),
    })
      .then((res) => res.json())
      .then((result) => {
        // console.log("data is coming in ", result);
        if (result.insertedId) {
            newUser._id=result.insertedId
          alert("data is added");
          const newStudent=[...students,newUser]
          setStudents(newStudent)

        }
      });
  };





  //deleted data code 
  const handleDelete=(id)=>{
    fetch(`http://localhost:3000/student/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("your data is deleted", data);
        if(data.deletedCount){
            alert("your data is deleted ")
            const presentStudent=students.filter(student=>student._id!==id)
            setStudents(presentStudent)
        }
      });



  }

  return (
    <div>
      <p>Total student: {students.length}</p>
      <form onSubmit={handleUserSend}>
        <input type="text" name="name" id="" />
        <br />
        <input type="email" name="email" id="" />
        <br />

        <button type="submit">Add User</button>
      </form>

      <p>------------------</p>
      {students.map((student) => (
        <p>
          {student.name} .....{student.email}
          <Link to={`/update/${student._id}`}>update</Link>
          <button onClick={() => handleDelete(student._id)}>X</button>
        </p>
      ))}
    </div>
  );
};

export default User;