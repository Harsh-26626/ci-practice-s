import express, { type Express, type Request, type Response } from "express";
const app: Express = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// let a;

app.get("/health", (_: Request, res: Response) => {
  res.json({
    status: true,
    message: "Healthy",
    uptime: process.uptime(),
  });
});
app.get("/:id", (req: Request, res: Response) => {
  const { id } = req.params;
  console.log(typeof id);
  console.log(2 === 2);

  res.status(200).json({
    success: true,
    message: "Heyyyy ",
    id: id,
  });
});
// auth ban gaya

// products bik gaye

// paise bhi aa gaye!!!!!!!

app.listen(3000, () => {
  console.log("Server listening to port 3000");
});
