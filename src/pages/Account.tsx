import { Navigate } from "react-router-dom";

const Account = () => {
  const isLoggedIn = false; // change later when adding real auth

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen p-12">
      <h1 className="text-3xl font-semibold">My Account</h1>
    </div>
  );
};

export default Account;
