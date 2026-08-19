const {
  DynamoDBClient,
  PutItemCommand,
  ScanCommand,
  UpdateItemCommand,
  DeleteItemCommand,
} = require("@aws-sdk/client-dynamodb");

const client = new DynamoDBClient({
  region: "ap-south-1",
});

const TABLE = "Assignment2Table";

module.exports = {
  async create(data) {
    await client.send(
      new PutItemCommand({
        TableName: TABLE,
        Item: {
          id: { S: data.id },
          name: { S: data.name },
          age: { N: String(data.age) },
          active: { BOOL: data.active },
          genres: {
            L: data.genres.map((g) => ({ S: g })),
          },
          details: {
            M: {
              city: { S: data.details.city },
              country: { S: data.details.country },
            },
          },
        },
      })
    );

    return { message: "Author created" };
  },

  async find() {
    const result = await client.send(
      new ScanCommand({
        TableName: TABLE,
      })
    );

    return result.Items;
  },

  async update(id, data) {
    await client.send(
      new UpdateItemCommand({
        TableName: TABLE,
        Key: {
          id: { S: id },
        },
        UpdateExpression:
          "SET #name = :name, age = :age, active = :active",
        ExpressionAttributeNames: {
          "#name": "name",
        },
        ExpressionAttributeValues: {
          ":name": { S: data.name },
          ":age": { N: String(data.age) },
          ":active": { BOOL: data.active },
        },
      })
    );

    return { message: "Author updated" };
  },

  async delete(id) {
    await client.send(
      new DeleteItemCommand({
        TableName: TABLE,
        Key: {
          id: { S: id },
        },
      })
    );

    return { message: "Author deleted" };
  },
};
