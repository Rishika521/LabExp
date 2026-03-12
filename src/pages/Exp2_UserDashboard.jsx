function Header() {
  return (
    <div className="card">
      <h2>User Information Dashboard</h2>
      <p>This dashboard displays user details using reusable React components.</p>
    </div>
  );
}

function UserCard({ name, role, email, status }) {
  return (
    <div className="card user-card">

      <h3>{name}</h3>

      <p><strong>Role:</strong> {role}</p>

      <p><strong>Email:</strong> {email}</p>

      <p>
        <strong>Status:</strong>
        <span className={status === "Active" ? "online" : "offline"}>
          {status}
        </span>
      </p>

    </div>
  );
}

function Exp2() {

  const users = [
    {
      id: 1,
      name: "Raktim",
      role: "Frontend Developer",
      email: "raktim@gmail.com",
      status: "Active"
    },
    {
      id: 2,
      name: "Rahul",
      role: "Backend Developer",
      email: "rahul@gmail.com",
      status: "Inactive"
    },
    {
      id: 3,
      name: "Sneha",
      role: "UI Designer",
      email: "sneha@gmail.com",
      status: "Active"
    }
  ];

  return (
    <div>

      <Header />

      <div className="user-grid">
        {users.map((user) => (
          <UserCard
            key={user.id}
            name={user.name}
            role={user.role}
            email={user.email}
            status={user.status}
          />
        ))}
      </div>

    </div>
  );
}

export default Exp2;
