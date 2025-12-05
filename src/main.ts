import express from "express";
import {PORT} from "./util/env-utils"
import { publicRouter } from "./routes/public-api";
// import { privateRouter } from "./routes/private-api";
import { errorMiddleware } from "./middlewares/error-middleware";

const app = express()

app.use(express.json())
app.use("/api", publicRouter)
app.use(errorMiddleware)
// app.use("/api", privateRouter)

app.listen(PORT || 3000, () => {
    console.log(`Connected to port ${PORT}`);
});