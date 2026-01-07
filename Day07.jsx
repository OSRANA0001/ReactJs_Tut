import Day07B from "./Day07B";

function Day07() {
  let userData = [
    { Name: "Varun", Age: 26, Dept: "IT", Salary: 35000 },
    { Name: "Indra", Age: 22, Dept: "HR", Salary: 41000 },
    { Name: "Bheem", Age: 34, Dept: "RnD", Salary: 56000 },
    { Name: "Agni", Age: 21, Dept: "Finance", Salary: 70000 },
  ];

  return (
    <div>
      <h1>Welcome to Day 07</h1>
      {userData.map((item) => (
        <div key={item.Age}>
          <Day07B data={item} />
        </div>
      ))}
    </div>
  );
}

export default Day07;
