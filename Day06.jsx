import { useState } from "react";

// function Day06() { // FOR RADIO AND DROP DOWN MENU
//     const [gender,setGender]=useState('Male');
//     let [city,setCity]=useState('ahemdabad');
//   return (
//     <div>
//       <h4>Radio Button and Drop down menu</h4>
//       <h3>Select Gender</h3>
//       <input type="radio"  onChange={(event)=>setGender(event.target.value)} name="Gender" id="male" value={"Male"} checked={gender=='Male'}/>

//       <label htmlFor="male">Male</label>

//       <input type="radio"  onChange={(event)=>setGender(event.target.value)} name="Gender" id="female" value={"Female"} checked={gender=='Female'}/>

//       <label htmlFor="female">Female</label>

//       <h1>Selected Gender : {gender} </h1>

//       <br/><br/>
//       <h2>Select City</h2>
//       <select onChange={(event)=>setCity(event.target.value)}  defaultValue={"ahemdabad"}>
//         <option value="Delhi" > Delhi</option>
//         <option value="Gurgoan" >Gurgoan</option>
//         <option value="ahemdabad">Ahemdabad</option>

//       </select>
//       <h1>Selected city is : {city}</h1>
//     </div>
//   );
// }
// export default Day06;

function Day06() {
  let userData = [
    {
      Name: "Varun",
      Age: 26,
      Dept: "IT",
      Salary: 35000,
    },
    {
      Name: "Indra",
      Age: 22,
      Dept: "HR",
      Salary: 41000,
    },

    {
      Name: "Bheem",
      Age: 34,
      Dept: "RnD",
      Salary: 56000,
    },

    {
      Name: "Agni",
      Age: 21,
      Dept: "Finance",
      Salary: 70000,
    },
  ]
  return (
    <div>
      {/* <h1>Hello there</h1> */}
      <table border="1">
        <thead>
          <tr>
            <td>Name</td>
            <td>Age</td>
            <td>Dept</td>
            <td>Salary</td>
          </tr>
        </thead>
        <tbody>
          {userData.map((items) => (
            <tr key={items.Age}>
              <td>{items.Name}</td>
              <td>{items.Age}</td>
              <td>{items.Dept}</td>
              <td>{items.Salary}</td>
            </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}

export default Day06;
