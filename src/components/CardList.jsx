
import Card from "./Card";
import users from "../userProfile/users";

export default function CardList() {
  return (
    <div className="p-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {users.map((user) => (
        <Card
          key={user.id}
          name={user.name}
          email={user.email}
          role={user.role}
          profilePicture={user.profilePicture}
        />
      ))}
    </div>
  );
}
