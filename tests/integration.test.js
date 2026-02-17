const request = require("supertest");
const { MongoMemoryServer } = require("mongodb-memory-server");
const app = require("../src/app");
const { connectDB, disconnectDB } = require("../src/db");

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await connectDB(uri);
});

afterAll(async () => {
  await disconnectDB();
  await mongoServer.stop();
});

test("Insert expense & income and check dashboard", async () => {
  await request(app).post("/api/expenses").send({
    title: "Food",
    amount: 100,
    date: new Date()
  });

  await request(app).post("/api/income").send({
    title: "Salary",
    amount: 1000,
    date: new Date()
  });

  const res = await request(app).get("/api/dashboard");

  expect(res.body.totalIncome).toBe(1000);
  expect(res.body.totalExpenses).toBe(100);
  expect(res.body.balance).toBe(900);
});
