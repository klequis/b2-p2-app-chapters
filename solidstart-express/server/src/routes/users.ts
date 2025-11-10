import express from "express";
import { getItems, addItem, updateItem, deleteItem, resetData } from "../db/index.js";
import { User } from "../db/types.js";
import { AddUserSchema, UpdateUserSchema, DeleteUserSchema } from "../schemas.js";
import { log } from  "../utils/index.js";
import { logFn } from "../utils/logFn.js";
import { isArray } from "../utils/isArray.js";

const modName = "routes/users";

const router = express.Router();

const users: User[] = [
  { id: 1, name: "Alice Johnson", age: 28, isadmin: false, isdefault: false },
  { id: 2, name: "Bob Smith", age: 35, isadmin: true, isdefault: false },
  { id: 3, name: "Carol Davis", age: 42, isadmin: false, isdefault: false },
  { id: 4, name: "David Wilson", age: 31, isadmin: false, isdefault: false },
  { id: 5, name: "Eve Brown", age: 29, isadmin: false, isdefault: false },
  { id: 6, name: "Frank Miller", age: 38, isadmin: false, isdefault: false },
  { id: 7, name: "Grace Taylor", age: 45, isadmin: false, isdefault: false },
  { id: 8, name: "Henry Adams", age: 33, isadmin: false, isdefault: false }
];



/* Reset users to default state */
router.post("/reset", async (req, res) => {
  try {
    logFn(modName, "/users/reset POST");
    log("green", "Resetting users to default state");

    // Populate with the users array
    await resetData("users", users);

    log("green", "/users/reset POST - reset successful");
    res.json({ success: true });
  } catch (error) {
    log("red", "/users/reset POST - error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

/* GET users listing. */
router.get("/", async function (req, res, next) {
  logFn(modName, "/users GET");
  // throw new Error('router.get: Test error handling');
  const r = await getItems<User>("users");
  log("green", "/users GET", { r });
  isArray("users get '/' | r", r);
  res.send(r ?? []);
});

router.get("/:id", async (req, res, next) => {
  try {
    logFn(modName, "/users/:id GET");
    const { id } = req.params;
    
    // Validate id parameter
    const idValidation = DeleteUserSchema.safeParse({ id: Number(id) });
    if (!idValidation.success) {
      log("red", "Invalid id parameter:", idValidation.error.format());
      return res.status(400).json({
        success: false,
        error: "Invalid ID parameter",
        message: "ID must be a valid positive number",
        details: idValidation.error.format()
      });
    }
    
    log("green", "params:", { id });
    const r = await getItems<User>("users");
    log("green", "", { r });
    const foundUser = r?.find((user) => user.id === Number(id));
    log("green", "", { foundUser });
    const r1 = foundUser ? [foundUser] : [];
    isArray("users get '/:id' | r1", r1);
    res.send(r1);
  } catch (error) {
    log("red", "/users/:id GET - error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

//? Should this return something else?
//TODO: See what happens if this fails to add the item to the db
router.post("/", async (req, res) => {
  try {
    logFn(modName, "/users POST");
    log("green", "Request body:", { body: req.body });
    
    // Validate request body
    const validation = AddUserSchema.safeParse(req.body);
    if (!validation.success) {
      log("red", "Validation failed:", validation.error.format());
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        message: "Invalid user data provided",
        details: validation.error.format()
      });
    }
    
    const validatedUser = validation.data;
    log("green", "Validated user data:", { validatedUser });
    
    const r = await addItem<User>("users", validatedUser);
    log("green", "Add user result:", { r });
    res.status(201).json({ success: true, data: r });
  } catch (error) {
    log("red", "/users POST - error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

// update
router.patch("/:id", async (req, res) => {
  try {
    logFn(modName, "/users PATCH");
    const { id } = req.params;
    log("green", "params:", { id });
    log("green", "Request body:", { body: req.body });

    // Combine id from params with body data for validation
    const updateData = { id: Number(id), ...req.body };
    
    // Validate the complete update data
    const validation = UpdateUserSchema.safeParse(updateData);
    if (!validation.success) {
      log("red", "Validation failed:", validation.error.format());
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        message: "Invalid user data provided",
        details: validation.error.format()
      });
    }

    const validatedData = validation.data;
    log("green", "Validated update data:", { validatedData });

    await updateItem<User>("users", validatedData);
    log("green", "/users PATCH - update successful");
    res.json({ success: true });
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
    const validation = DeleteUserSchema.safeParse({ id: Number(id) });
    if (!validation.success) {
      log("red", "Invalid id parameter:", validation.error.format());
      return res.status(400).json({
        success: false,
        error: "Invalid ID parameter",
        message: "ID must be a valid positive number",
        details: validation.error.format()
      });
    }

    const { id: validatedId } = validation.data;
    const result = await deleteItem<User>("users", validatedId);
    log("green", "/users DELETE - delete successful:", result);
    res.json({ success: true });
  } catch (error) {
    log("red", "/users DELETE - error:", error);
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
      "POST /users/reset",
      "PATCH /users/:id",
      "DELETE /users/:id",
    ],
  });
});

export default router;
