import React from 'react';
import { useLoaderData } from 'react-router';

const Update = () => {
    const student=useLoaderData();
    
    const handelUpdateUser=(e)=>{
        e.preventDefault();
        const name=e.target.name.value;
        const email=e.target.email.value;
        console.log( name,email)
        const updateUser={name,email}


    fetch(` http://localhost:3000/student/${student._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updateUser),
    })
      .then((res) => res.json())
      .then((data) => {
        // console.log("after update", data);
        if(data.modifiedCount){
            alert("data is updated successfully ")
        }

      });






    }
    return (
        <div>
            <h1>Hello from update page</h1>

            <form onSubmit={handelUpdateUser}>
                <input type="text" name="name" defaultValue={student.name} id="" />
                <br />
                <input type="email" name="email"defaultValue={student.email} id="" />
                <br />
                <input type="submit" value="update" />
            </form>
            
        </div>
    );
};

export default Update;