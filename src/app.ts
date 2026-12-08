import express, { type Express, type Request, type Response } from "express";
import { userRoute, vendorRoute, metaRoute } from "./ubuntu/server/route.js";

const app: Express = express();
const port = 7295;

app.use(userRoute);
app.use(vendorRoute);
app.use(metaRoute);

app.listen(port, () => {
  console.log(`listening on port ${port}`);
});
