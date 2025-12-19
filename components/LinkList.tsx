import { Link } from "@/types";
import LinkButton from "./LinkButton";

interface LinkListProps {
  links: Link[];
}

export default function LinkList({ links }: LinkListProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      {links.map((link) => (
        <LinkButton key={link.id} link={link} />
      ))}
    </div>
  );
}
