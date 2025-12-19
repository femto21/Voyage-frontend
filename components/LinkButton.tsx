import { Link } from "@/types";
import { Button } from "./ui/button";

interface LinkButtonProps {
  link: Link;
}

export default function LinkButton({ link }: LinkButtonProps) {
  return (
    <a href={link.url} target="_blank" rel="noopener noreferrer">
      <Button className="w-72 cursor-pointer">{link.title}</Button>
    </a>
  );
}
