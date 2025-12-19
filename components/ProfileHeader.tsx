import { User } from "@/types";

interface ProfileHeaderProps {
  user: User;
}

export default function ProfileHeader({ user }: ProfileHeaderProps) {
  console.log(user.username);
  return (
    <div className="m-auto w-fit flex flex-col items-center gap-2 mb-4">
      <div className="">
        <img
          src={user.profileImageUrl}
          alt={user.username}
          width={96}
          height={96}
          style={{ borderRadius: "50%" }}
        />
      </div>
      <h2>@{user.username}</h2>
      <p>{user.bio}</p>
    </div>
  );
}
