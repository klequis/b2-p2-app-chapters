import express from "express";
import { getItems, addItem, updateItem, deleteItem } from "../db/index.js";
import { User } from "../db/types.js";
import { log } from  "../utils/index.js";
import { logFn } from "../utils/logFn.js";
import { isArray } from "../utils/isArray.js";

const modName = "routes/users";

const router = express.Router();

/**
 * getData returns: string | number | boolean | object | null
 * So [] and null are valid returns
 * string | number | boolen would not be valid here
 */

/* GET users listing. */
router.get("/", async function (req, res, next) {
  logFn(modName, "/users GET");
  // throw new Error('router.get: Test error handling');
  const r = await getItems<User>("users");
  log("green", "", { r });
  isArray("users get '/' | r", r);
  res.send(r ?? []);
});

router.get("/:id", async (req, res, next) => {
  logFn(modName, "/users/:id GET");
  const { id } = req.params;
  log("green", "params:", { id });
  const r = await getItems<User>("users");
  log("green", "", { r });
  // if (r) {
  const foundUser = r?.find((user) => user.id === Number(id));
  log("green", "", { foundUser });
  const r1 = foundUser ? [foundUser] : [];
  isArray("users get '/:id' | r1", r1);
  res.send(r1);
  // } else {
  // res.send([]);
  // }
});

//? Should this return something else?
//TODO: See what happens if this fails to add the item to the db
router.post("/", async (req, res) => {
  logFn(modName, "/users POST");
  log("green", "", { body: req.body });
  const { name, age, isAdmin, isDefault } = req.body;
  const u = { name, age, isAdmin: isAdmin ?? false, isDefault: isDefault ?? false };
  log("green", "", { u });
  const r = await addItem<User>("users", u);
  log("green", "", { r });
  res.send({ success: true });
});

// update
router.patch("/:id", async (req, res) => {
  try {
    logFn(modName, "/users PATCH");
    const { id } = req.params;
    log("green", "params:", { id });
    log("green", "", { body: req.body });

    // Validate id parameter
    if (!id || isNaN(Number(id))) {
      log("red", "Invalid id parameter:", id);
      return res.status(400).json({
        success: false,
        error: "Invalid ID parameter",
        message: "ID must be a valid number",
      });
    }

    // Validate request body
    if (!req.body || Object.keys(req.body).length === 0) {
      log("red", "Empty request body");
      return res.status(400).json({
        success: false,
        error: "Empty request body",
        message: "Request body is required for update",
      });
    }

    const { name, isAdmin, age, isDefault } = req.body;
    const newUser: Partial<User> & { id: number } = { 
      id: Number(id), 
      name, 
      isAdmin, 
      ...(age !== undefined && { age }), 
      ...(isDefault !== undefined && { isDefault })
    };
    log("green", "", { newUser });

    await updateItem<User>("users", newUser);
    log("green", "/users PATCH - update successful");
    res.send({ success: true });
  } catch (error) {
    log("red", "/users PATCH - error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message:
        error instanceof Error
          ? `Server: ${error.message}`
          : "Server; Unknown error",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    logFn(modName, "/users DELETE");
    const { id } = req.params;
    log("green", "params:", { id });

    // Validate id parameter
    // if (!id || isNaN(Number(id))) {
    //   log("red", "Invalid id parameter:", id);
    //   return res.status(400).json({
    //     success: false,
    //     error: "Invalid ID parameter",
    //     message: "ID must be a valid number"
    //   });
    // }

    const result = await deleteItem<User>("users", Number(id));
    log("green", "/users DELETE - delete successful:", result);
    res.send({ success: true });
  } catch (error) {
    log("red", "/users DELETE - error:", error);
    // res.status(500).json({
    //   success: false,
    //   error: "Internal server error",
    //   message: error instanceof Error ? error.message : "Unknown error"
    // });
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

// Catch-all route for unmatched paths
router.use((req, res) => {
  logFn(modName, "catch-all route");
  log("red", "Unmatched route:", {
    method: req.method,
    path: req.path,
    originalUrl: req.originalUrl,
    params: req.params,
    query: req.query,
  });

  res.status(404).json({
    success: false,
    error: "Route not found",
    message: `${req.method} ${req.path} is not a valid endpoint`,
    availableRoutes: [
      "GET /users",
      "GET /users/:id",
      "POST /users",
      "PATCH /users/:id",
    ],
  });
});

export default router;
