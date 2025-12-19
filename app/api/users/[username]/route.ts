import { ddb } from "@/lib/dynamo";
import { QueryCommand } from "@aws-sdk/lib-dynamodb";
import { User, Link } from "@/types";

export const dynamic = "force-dynamic";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;

  const result = await ddb.send(
    new QueryCommand({
      TableName: process.env.DYNAMODB_TABLE!,
      KeyConditionExpression: "pk = :pk",
      ExpressionAttributeValues: {
        ":pk": `USER#${username}`,
      },
    })
  );

  if (!result.Items || result.Items.length === 0) {
    return new Response("User not found", { status: 404 });
  }

  const userItem = result.Items.find((i) => i.sk === "PROFILE");
  const linkItems = result.Items.filter((i) => i.sk.startsWith("LINK#"));

  const user: User = {
    id: 1,
    username,
    bio: userItem?.bio,
    profileImageUrl: userItem?.profileImageUrl,
  };

  const links: Link[] = linkItems.map((item, index) => ({
    id: index + 1,
    title: item.title,
    url: item.url,
  }));

  return Response.json({ user, links });
}
