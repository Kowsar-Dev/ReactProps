
import Card from "./Card";
import users from "../userProfile/users";

export default function CardList() {
  return (
    <div className=" flex flex-col gap-20 justify-center items-center ">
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
