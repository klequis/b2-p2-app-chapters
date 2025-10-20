import express from "express";
import { getData, insertItem, updateItem, deleteItem } from "../db/index.js";
import { log } from "../utils/log.js";
import { logFn } from "../utils/logFn.js";

const modName = "routes/users";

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
  const a = (await getData("users", "data")) as object[] | null;
  log("green", "USERS after getData a:", a);
  res.send(a ?? []);
});

router.get("/:id", async (req, res, next) => {
  const { id } = req.params;
  log("green", "USERS id:", id);
  const a = (await getData("users", "data")) as object[] | null;
  log("green", "USERS after getData a:", a);
  if (a) {
    const b = a.find((user: any) => user.id === Number(id));
    log("green", "USERS after find b:", b);
    res.send(b ?? []);
  } else {
    res.send([]);
  }
});

router.post("/", async (req, res) => {
  logFn(modName, "router.post /");
  log("green", "router.post / body:", req.body);
  const { name, isadmin } = req.body;
  const u = { name, isadmin };
  log("green", "router.post / u:", { u });
  await insertItem("users", u);
  res.send({ success: true });
});

// update
router.patch("/:id", async (req, res) => {
  try {
    logFn(modName, "router.patch /:id");
    const { id } = req.params;
    log("green", "router.patch /:id id:", id);
    log("green", "router.patch /:id req.body:", req.body);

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

    const { name, isadmin, age, default: isDefault } = req.body;
    const u = { id: Number(id), name, isadmin, age, default: isDefault };
    log("green", "router.patch /:id update data:", u);

    await updateItem("users", Number(id), u);
    log("green", "router.patch /:id - update successful");
    res.send({ success: true });
  } catch (error) {
    log("red", "router.patch /:id error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    logFn(modName, "router.delete");
    const { id } = req.params;
    log("green", "", { id });

    // Validate id parameter
    // if (!id || isNaN(Number(id))) {
    //   log("red", "Invalid id parameter:", id);
    //   return res.status(400).json({
    //     success: false,
    //     error: "Invalid ID parameter",
    //     message: "ID must be a valid number"
    //   });
    // }

    const result = await deleteItem("users", Number(id));
    log("green", "router.delete /:id - delete successful:", result);
    res.send({ success: true });
  } catch (error) {
    log("red", "router.delete /:id error:", error);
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
