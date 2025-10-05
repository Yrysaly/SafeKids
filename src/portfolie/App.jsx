
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Header";
import Feed from "./Feed";
import Profile from "./Profile";
import Auth from "./Auth";
import Moderator from "./Moderator";
import Settings from "./Settings";

function App() {
  const [user, setUser] = useState(null); // null = guest
  const [parentControl, setParentControl] = useState(true);
  const [blacklist, setBlacklist] = useState(["жарамсыз1", "жарамсыз2"]);

  function sanitizeText(text) {
    let out = String(text);
    blacklist.forEach((bad) => {
      const re = new RegExp(bad, "gi");
      out = out.replace(re, "●●●");
    });
    return out;
  }

  return (
    <Router> <div className="app">
      <Header
        user={user}
        setUser={setUser}
        parentControl={parentControl}
        togglePC={() => setParentControl(!parentControl)}
      />

      <main className="container">
        <Routes>
          <Route
            path="/"
            element={
              <Feed
                user={user}
                sanitize={sanitizeText}
                parentControl={parentControl}
              />
            }
          />
          <Route path="/profile" element={<Profile user={user} />} />
          <Route path="/auth" element={<Auth setUser={setUser} />} />
          <Route
            path="/moderator"
            element={
              <Moderator blacklist={blacklist} setBlacklist={setBlacklist} />
            }
          />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </main>
    </div>
    </Router>
   
  );
}

export default App;