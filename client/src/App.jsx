
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/NavBar.jsx";

import Home from "./components/Home";
import NewPost from "./components/NewPost";
import PostDetails from "./components/PostDetails";
import EditPost from "./components/EditPost";
import "./App.css";
import "./index.css";
import "./Home.css";

  function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new-post" element={<NewPost />} />
          <Route path="/posts/:id" element={<PostDetails />} />
          <Route path="/posts/:id/edit" element={<EditPost />} />
        </Routes>
      </main>
    </BrowserRouter>
    
  );
}

export default App;
