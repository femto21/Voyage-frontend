"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ProfileHeader from "@/components/ProfileHeader";
import LinkList from "@/components/LinkList";
import { User, Link } from "@/types";

export default function ProfilePage() {
  const params = useParams();
  const username = params.username as string;

  const [profile, setProfile] = useState<User | null>(null);
  const [links, setLinks] = useState<Link[]>([]);

  useEffect(() => {
    if (!username) return;

    fetch(`/api/users/${username}`)
      .then((res) => res.json())
      .then((data) => {
        setProfile(data.user);
        setLinks(data.links);
      });
  }, [username]);

  if (!profile) return <p>Loading...</p>;

  return (
    <div className="max-w-96 mx-auto h-[60vh] flex justify-center flex-col ">
      <ProfileHeader user={profile} />
      <LinkList links={links} />
    </div>
  );
}
