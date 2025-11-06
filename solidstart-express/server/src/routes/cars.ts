import express from "express";
import {
  getItems,
  addItem,
  updateItem,
  deleteItem,
  resetData,
} from "../db/index.js";
import { Car } from "../db/types.js";
import { AddCarSchema, UpdateCarSchema, DeleteCarSchema } from "../schemas.js";
import { log } from "../utils/index.js";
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
  try {
    logFn(modName, "/cars/:id GET");
    const { id } = req.params;

    // Validate id parameter
    const idValidation = DeleteCarSchema.safeParse({ id: Number(id) });
    if (!idValidation.success) {
      log("red", "Invalid id parameter:", idValidation.error.format());
      return res.status(400).json({
        success: false,
        error: "Invalid ID parameter",
        message: "ID must be a valid positive number",
        details: idValidation.error.format(),
      });
    }

    log("green", "params:", { id });
    const r = await getItems<Car>("cars");
    log("green", "", { r });
    const foundCar = r?.find((car) => car.id === Number(id));
    log("green", "", { foundCar });
    const r1 = foundCar ? [foundCar] : [];
    isArray("cars get '/:id' | r1", r1);
    res.send(r1);
  } catch (error) {
    log("red", "/cars/:id GET - error:", error);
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
    logFn(modName, "/cars POST");
    log("green", "Request body:", { body: req.body });

    // Validate request body
    const validation = AddCarSchema.safeParse(req.body);
    if (!validation.success) {
      log("red", "Validation failed:", validation.error.format());
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        message: "Invalid car data provided",
        details: validation.error.format(),
      });
    }

    const validatedCar = validation.data;
    log("green", "Validated car data:", { validatedCar });

    const r = await addItem<Car>("cars", validatedCar);
    log("green", "Add car result:", { r });
    res.status(201).json({ success: true, data: r });
  } catch (error) {
    log("red", "/cars POST - error:", error);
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
    logFn(modName, "/cars PATCH");
    const { id } = req.params;
    log("green", "params:", { id });
    log("green", "Request body:", { body: req.body });

    // Combine id from params with body data for validation
    const updateData = { id: Number(id), ...req.body };

    // Validate the complete update data
    const validation = UpdateCarSchema.safeParse(updateData);
    if (!validation.success) {
      log("red", "Validation failed:", validation.error.format());
      return res.status(400).json({
        success: false,
        error: "Validation failed",
        message: "Invalid car data provided",
        details: validation.error.format(),
      });
    }

    const validatedData = validation.data;
    log("green", "Validated update data:", { validatedData });

    await updateItem<Car>("cars", validatedData);
    log("green", "/cars PATCH - update successful");
    res.json({ success: true });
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
    const validation = DeleteCarSchema.safeParse({ id: Number(id) });
    if (!validation.success) {
      log("red", "Invalid id parameter:", validation.error.format());
      return res.status(400).json({
        success: false,
        error: "Invalid ID parameter",
        message: "ID must be a valid positive number",
        details: validation.error.format(),
      });
    }

    const { id: validatedId } = validation.data;
    const result = await deleteItem<Car>("cars", validatedId);
    log("green", "/cars DELETE - delete successful:", result);
    res.json({ success: true });
  } catch (error) {
    log("red", "/cars DELETE - error:", error);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

const cars: Car[] = [
  { id: 1, make: "Aston Martin", model: "Vantage", year: 2021, miles: 8750 },
  { id: 2, make: "BMW", model: "M3 Competition", year: 2022, miles: 15200 },
  { id: 3, make: "Renault", model: "Mégane RS", year: 2020, miles: 22000 },
  { id: 4, make: "Hyundai", model: "Kona Electric", year: 2021, miles: 18400 },
  { id: 5, make: "Toyota", model: "GR Supra", year: 2022, miles: 9850 },
  { id: 6, make: "Mazda", model: "MX-5 Miata", year: 2022, miles: 7500 },
  { id: 7, make: "Audi", model: "A4", year: 2021, miles: 12300 },
  { id: 8, make: "Subaru", model: "WRX STI", year: 2020, miles: 14750 },
  { id: 9, make: "Hyundai", model: "Ioniq 5", year: 2022, miles: 11800 },
  { id: 10, make: "Nissan", model: "Z", year: 2023, miles: 5200 },
];

router.post("/reset", async (req, res) => {
  try {
    logFn(modName, "/cars/reset POST");

    // Populate with the cars array
    await resetData("cars", cars);

    log("green", "/cars/reset POST - reset successful");
    res.json({ success: true });
  } catch (error) {
    log("red", "/cars/reset POST - error:", error);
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
