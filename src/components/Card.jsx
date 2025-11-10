
function Card({ name, email, role, profilePicture }) {
  return (
    <div className="p-4 border rounded-lg shadow-md flex items-center gap-4 bg-white">
      <img
        src={profilePicture}
        alt={name}
        className="w-16 h-16 rounded-full object-cover"
      />
      <div>
        <h2 className="text-lg font-semibold">{name}</h2>
        <p className="text-gray-600">{email}</p>
        <span className="text-sm text-blue-500">{role}</span>
      </div>
    </div>
  );
}

export default Card;
