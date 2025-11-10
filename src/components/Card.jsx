
function Card({ name, email, role, profilePicture }) {
  return (
    <div className="max-w-sm w-full bg-white rounded-xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-1.02 hover:shadow-2xl">
      <div className="flex items-center p-6 gap-4">
        <div className="">
          <img
            className="w-20 h-20 rounded-full border-2 border-gradient-to-r from-blue-400 via-purple-500 to-pink-500 object-cover"
            src={profilePicture}
            alt={name}
          />
        </div>
        <div>
          <span className="text-sm font-medium text-indigo-500 uppercase">{role}</span>
          <h2 className="mt-1 text-xl font-bold text-gray-900">{name}</h2>
          <p className="mt-1 text-gray-600">{email}</p>
        </div>
      </div>
      <div className="px-6 pb-4 flex justify-end">
        <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium rounded-lg shadow hover:from-purple-600 hover:to-blue-500 transition">
          View Profile
        </button>
      </div>
    </div>
  );
}

export default Card;
