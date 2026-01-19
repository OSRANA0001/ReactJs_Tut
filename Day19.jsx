import { useRef } from "react";

function Day19() {
  let user = useRef();
  let pass = useRef();

  let handleForm = (event) => {
    event.preventDefault();
    // console.log(event);

    let username = document.querySelector("#username").value;
    console.log(username);
    let password = document.querySelector("#password").value;
    console.log(password);
  };

  const handleFormRef = (event) => {
    event.preventDefault();
    const uname = user.current.value;
    const passW = pass.current.value;

    console.log("HandleFormRef", uname, passW);
  };

  return (
    <div>
      <h1> welcome to Day 19</h1>
      <form action="" method="post" onSubmit={handleForm}>
        <input type="text" id="username" placeholder="Enter UserName" />
        <br /> <br />
        <input type="password" id="password" placeholder="Enter PassWord" />
        <br /> <br />
        <button>Submit</button>
      </form>
      <hr />

      <div>
        <h2>UNCONTROLLED COMPONENT WITH USEREF</h2>
        <form action="" method="post" onSubmit={handleFormRef}>
          <input
            ref={user}
            type="text"
            id="username"
            placeholder="Enter UserName"
          />
          <br /> <br />
          <input
            ref={pass}
            type="password"
            id="password"
            placeholder="Enter PassWord"
          />
          <br /> <br />
          <button>Submit</button>
        </form>
      </div>
    </div>
  );
}
export default Day19;
