import Header from "./components/Header/Header"
import { Routes, Route, BrowserRouter } from "react-router-dom"
import Main from "./components/Main/Main"
import Demos from "./components/Main/Demos"
import About from "./components/Main/About"
import Blog from "./components/Main/Blog"
import Contact from "./components/Main/Contact"
import Signin from "./components/Main/Signin"
import Signup from "./components/Main/Signup"
import Header_bot from "./components/Header/Header_bot"
import Footter from "./components/Footter/Footter"


function App() {

  return (
    <>
      <BrowserRouter>
        <Header />
        <Header_bot/>
        <Main/>
        <Footter/>
        <Routes>
          <Route path="/home" element={<Main />} />
          <Route path="/demos" element={<Demos/>} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
