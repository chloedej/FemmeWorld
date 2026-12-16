import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/NavBar.jsx";

import Home from "./components/Home";
import Dashboard from "./components/Dashboard";
import CategoryPage from "./components/CategoryPage";
import CommunityFeed from "./components/CommunityFeed";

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

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/categories/:slug"
            element={<CategoryPage />}
          />

          <Route
            path="/community"
            element={
              <div className="container">
                <header className="page-header">
                  <h1>All Discussions</h1>
                  <p>
                    Discover conversations across
                    every community.
                  </p>
                </header>

                <CommunityFeed />
              </div>
            }
          />

          <Route
            path="/new-post"
            element={<NewPost />}
          />

          <Route
            path="/posts/:id"
            element={<PostDetails />}
          />

          <Route
            path="/posts/:id/edit"
            element={<EditPost />}
          />

        </Routes>
      </main>

    </BrowserRouter>
  );
}

export default App;