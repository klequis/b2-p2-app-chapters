import express from "express";
import { getData } from "../db/index.js";
import { log } from "../utils/log.js";

type User = {
  id: number;
  name: string;
  admin: boolean;
};

const router = express.Router();


/**
 * getData returns: string | number | boolean | object | null
 * So [] and null are valid returns
 * string | number | boolen would not be valid here
 */

/* GET users listing. */
router.get("/", async function (req, res, next) {
  // log("green", "USERS before getData")
  // throw new Error('router.get: Test error handling');
  const a = await getData("users", "data") as object[] | null;
  log("green", "USERS after getData a:", a);
  res.send(a ?? []);
});

router.post('/users-add', (req, res) => {
  // res.redirect('/users');
  const a = req.body;
  console.log({ a });
});

export default router;
