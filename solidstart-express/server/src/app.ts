import express from "express";
import morgan from "morgan";
import cors from "cors";
import indexRouter from "./routes/home.js";
import usersRouter from "./routes/users.js";
import carsRouter from "./routes/cars.js";
const PORT = 4001;

const app = express();

app.use(morgan("dev"));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use("/server/", indexRouter);
app.use("/server/users", usersRouter);
app.use("/server/users/:id", usersRouter);
app.use("/server/users/edit/:id", usersRouter);
app.use("/server/cars", carsRouter);
app.use("/server/cars/:id", carsRouter);
app.use("/server/cars/edit/:id", carsRouter);

// 404 handler for non-existent routes
app.use((req, res, next) => {
  res.status(404).json({
    message: `The requested route '${req.originalUrl}' does not exist on this server`,
    tip: `The available routes are:${[
      "GET /server/users",
      "GET /server/users/:id",
      "POST /server/users",
      "PATCH /server/users/:id",
      "DELETE /server/users/:id",
      "GET /server/cars",
      "GET /server/cars/:id",
      "POST /server/cars",
      "PATCH /server/cars/:id",
      "DELETE /server/cars/:id",
      "GET /server/home",
    ].join(", ")}`,
  });
});

// Error handling middleware
app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error("Server error:", err);
    res.status(500).json({
      success: false,
      error: "Internal server error",
      message: err.message || "An unexpected error occurred",
      statusCode: 500,
    });
  }
);

// Start server only if not in test environment
if (process.env.NODE_ENV !== "test" && !process.env.JEST_WORKER_ID) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

export default app;
