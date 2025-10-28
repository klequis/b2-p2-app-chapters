import express from "express";
import { getItems, addItem, updateItem, deleteItem } from "../db/index.js";
import { Car } from "../db/types.js";
import { log } from  "../utils/index.js";
import { logFn } from "../utils/logFn.js";
import { isArray } from "../utils/isArray.js";

const modName = "routes/cars";

const router = express.Router();


/* GET cars listing. */
router.get("/", async function (req, res, next) {
  logFn(modName, "/cars GET");
  // throw new Error('router.get: Test error handling');
  const r = await getItems<Car>("cars");
  log("green", "/cars GET", { r });
  isArray("cars get '/' | r", r);
  res.send(r ?? []);
});

router.get("/:id", async (req, res, next) => {
  logFn(modName, "/cars/:id GET");
  const { id } = req.params;
  log("green", "params:", { id });
  const r = await getItems<Car>("cars");
  log("green", "", { r });
  // if (r) {
  const foundCar = r?.find((car) => car.id === Number(id));
  log("green", "", { foundCar });
  const r1 = foundCar ? [foundCar] : [];
  isArray("cars get '/:id' | r1", r1);
  res.send(r1);
  // } else {
  // res.send([]);
  // }
});

//? Should this return something else?
//TODO: See what happens if this fails to add the item to the db
router.post("/", async (req, res) => {
  logFn(modName, "/cars POST");
  log("green", "", { body: req.body });
  const { make, model, year, miles } = req.body;
  const c = { make, model, year: year ? Number(year) : 0, miles: miles ?? 0 };
  log("green", "", { c });
  const r = await addItem<Car>("cars", c);
  log("green", "", { r });
  res.send({ success: true });
});

// update
router.patch("/:id", async (req, res) => {
  try {
    logFn(modName, "/cars PATCH");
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

    const { make, model, year, miles } = req.body;
    const newCar: Partial<Car> & { id: number } = { 
      id: Number(id), 
      make, 
      model, 
      ...(year !== undefined && { year: Number(year) }),
      ...(miles !== undefined && { miles })
    };
    log("green", "", { newCar });

    await updateItem<Car>("cars", newCar);
    log("green", "/cars PATCH - update successful");
    res.send({ success: true });
  } catch (error) {
    log("red", "/cars PATCH - error:", error);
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
    logFn(modName, "/cars DELETE");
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

    const result = await deleteItem<Car>("cars", Number(id));
    log("green", "/cars DELETE - delete successful:", result);
    res.send({ success: true });
  } catch (error) {
    log("red", "/cars DELETE - error:", error);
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
      "GET /cars",
      "GET /cars/:id",
      "POST /cars",
      "PATCH /cars/:id",
      "DELETE /cars/:id",
    ],
  });
});

export default router;