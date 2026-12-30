import { useLoaderData } from "react-router";

const Users = () => {
  const users = useLoaderData();

  console.log(users);

  return (
    <div>
      <ul className="mr-4.5">
        {users.map((user) => (
          <li className="text-blue-400" key={user.id}>{`${user.id}. ${user.name}`}</li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
