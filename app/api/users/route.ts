import { ddb } from "@/lib/dynamo";
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { username, bio, profileImageUrl } = body;

  if (!username) {
    return new Response("Username required", { status: 400 });
  }

  await ddb.send(
    new PutCommand({
      TableName: process.env.DYNAMODB_TABLE!,
      Item: {
        pk: `USER#${username}`,
        sk: "PROFILE",
        bio,
        profileImageUrl,
        createdAt: new Date().toISOString(),
      },
      ConditionExpression: "attribute_not_exists(pk)",
    })
  );

  return Response.json({ success: true });
}
