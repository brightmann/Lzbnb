import { NextApiHandler } from "next";
import { getDatabaseConnection } from "../../../lib/getDatabaseConnection";
import md5 from "md5";
import { User } from "../../../src/entity/User";
import { UserValidator } from "../../../src/model/UserValidator";

const users: NextApiHandler = async (req, res) => {
  // Registration is closed (owner signed up already); reject all new accounts.
  res.setHeader("Content-Type", "application/json");
  res.statusCode = 403;
  res.end(JSON.stringify({ message: "注册已关闭" }));
};

export default users;
