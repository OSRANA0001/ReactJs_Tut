import { useFormStatus } from "react-dom";
function Day22() {
  const handleDelay = async () => {
    await new Promise((res) => setTimeout(res, 2000));
    console.log("Submitted");
  };

  function UserForm() {
    const { pending } = useFormStatus();
    console.log(pending);
    return (
      <div>
        <input type="text" placeholder="Enter UserName" /> <br /> <br />
        <input type="password" placeholder="Enter PassWord" /> <br /> <br />
        <button disabled={pending}>Submit</button>
      </div>
    );
  }

  return (
    <div>
      <form action={handleDelay}>
        <UserForm />
      </form>
    </div>
  );
}

export default Day22;
