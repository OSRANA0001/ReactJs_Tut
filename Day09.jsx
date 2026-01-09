function Day09() {
  const collage = [
    {
      name: "C.u.shah",
      city: "Surendranagar",
      website: "c.u.shah.org.com",

      student: [
        {
          name: "Ganesh",
          age: 21,
          id: 4,
        },
      ],
    },
    {
      name: "IIT MADARAS",
      city: "MADRAS",
      website: "MADRASIIT.COM",
      student: [
        {
          name: "krishna",
          age: 33,
          id: 21,
        },
      ],
    },
  ];
  console.log(collage);
  return (
    <div>
      <h1>NESTED LOOPSS</h1>

      {collage.map((item, index) => (
        <div
          key={index}
          style={{
            background: "whitesmoke",
            color: "#",
            padding: "20px",
            marginBottom: "3px",
            border: "1px solid black",
            borderRadius: "5px",
          }}
        >
          <h2>Name : {item.name}</h2>
          <ul>
            <h3>City:{item.city}</h3>
            <h3>Website:{item.website}</h3>
          </ul>
          <div>
            <h2>Student Details</h2>
            {item.student.map((event) => (
              <div key={event.id}>
                <ol>
                  <li>
                    <h2>Name : {event.name}</h2>
                  </li>
                  <li>
                    <h2>Age : {event.age}</h2>
                  </li>
                  <li>
                    <h2>id : {event.id}</h2>
                  </li>
                </ol>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Day09;
