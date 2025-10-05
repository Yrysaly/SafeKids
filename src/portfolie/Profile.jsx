import React from "react";

function Profile({ user }) {
  if (!user) return <p>Алдымен кіріңіз.</p>;
  return (
    <section>
      <h2>Профиль</h2>
      <p>Аты: {user.name}</p>
      <p>Email: {user.email}</p>
    </section>
  );
}

export default Profile;