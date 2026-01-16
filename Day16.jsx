import styled from "styled-components";
function Day16(){
    
    // ONE WAY
    const Heading = styled.h1`
    color:red;
    border:2px solid green; `

    // ANOTHER WAY
    const AnotherHeading=styled.h3({
        color:"blue",
        border:"2px solid black",
        borderRadius:"3px",


    })
    return(
        <div>
            <h1>Welcome to Day 16</h1>
            <Heading>THIS IS THE TEXT FROM THE STYLED COMPONENT METHOD 1</Heading>
            <AnotherHeading>THIS ONE IS FROM STYLE COPONENT METHOD 2</AnotherHeading>
        </div>
    )
}
export default Day16;