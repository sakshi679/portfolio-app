import React from "react";
import ProfileCard from "./components/ProfileCard";

function App() {
  return (
    <div style={{ marginTop: "50px" }}>
      <ProfileCard
        name="Ahaan Panday"
        age={26}
        bio="Ahaan is an aspiring actor who enjoys working out, traveling, and spending time with friends and family. He has worked in short films and continues to hone his craft every day."
      />
    </div>
  );
}

export default App;
