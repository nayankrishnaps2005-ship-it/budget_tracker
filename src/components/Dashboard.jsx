function Dashboard({
  children,
  handleLogout,
}) {

  return (
    <div>

      <button onClick={handleLogout}>
        Logout
      </button>

      {children}

    </div>
  );
}

export default Dashboard;