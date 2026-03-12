import { useState } from "react";

function Exp1() {

  const [profile, setProfile] = useState({
    name: "Akash",
    role: "Student",
    status: "Offline"
  });

  const toggleStatus = () => {
    setProfile({
      ...profile,
      status: profile.status === "Offline" ? "Online" : "Offline"
    });
  };

  return (
    <div className="profile-container">

      <div className="profile-card">

        <h2>Profile Dashboard</h2>

        <div className="profile-info">
          <p><strong>Name:</strong> {profile.name}</p>
          <p><strong>Role:</strong> {profile.role}</p>
          <p>
            <strong>Status:</strong>
            <span className={profile.status === "Online" ? "online" : "offline"}>
              {profile.status}
            </span>
          </p>
        </div>

        <button onClick={toggleStatus}>
          Toggle Status
        </button>

      </div>

    </div>
  );
}

export default Exp1;
