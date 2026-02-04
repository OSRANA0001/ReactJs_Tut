import { useEffect, useState } from "react";

function Day35() {
  const [userData, setUserData] = useState([]);
  useEffect(() => {
    getUserData();
  }, []);

  async function getUserData() {
    let url = "https://dummyjson.com/user";
    let response = await fetch(url);
    response = await response.json();
    setUserData(response.users);
    console.log(response.users);
  }

  return (
    <div>
      <h2>API METHODS</h2>
      {/* GET / POST / PUT / DELETE */}
      {userData &&
        userData.map((user) => (
          <ul>
            <li>{user.firstName}</li>
            <li>{user.age}</li>
          </ul>
        ))}
    </div>
  );
}
export default Day35;
