const app = require("./app");
const { connectDB } = require("./db");

const PORT = 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/finance";

connectDB(MONGO_URI).then(() => {
  app.listen(PORT, () => console.log("Server running on port", PORT));
});
