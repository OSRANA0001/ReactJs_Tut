import { BrowserRouter , Routes,Route,Link } from "react-router";
function Day33(){
    return(
        <div>
            <BrowserRouter>
            <Link to="/">Home</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/about">About</Link>

            <Routes>
              <Route path="/" element={ <h1>Home</h1>}/> 
              <Route path="/about" element={<h2>About</h2>}/>  
              <Route path="/contact" element={<h3>Contact</h3>}/>  

            </Routes>
            
            </BrowserRouter>

        </div>
    )
}

export default Day33;