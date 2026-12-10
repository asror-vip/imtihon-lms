import express from "express"
import appRouter from "./routers/index.js"
import { config } from "dotenv"
import fileUpload from "express-fileupload"
import fs from "fs"
import { join } from "path"
config()

const app = express()

app.use(express.json())
app.use(fileUpload())
app.use("/api/v1", appRouter)

app.use((error, req, res, next) => {
    const status = error.status || 500
    if (status < 500) {
        return res.status(status).json({
            status: status,
            message: error.message,
            error: error.name
        })
    } else {
        fs.appendFileSync(join(process.cwd(), "src", "logs", "logger.txt"), `\n${new Date().toLocaleString()}_${req.method}_${req.url}_${error.name}: ${error.message}`)
        return res.status(status).json({
            status: status,
            message: "Internal server error"
        })
    }
})

app.listen(process.env.PORT, () => console.log("Server is running on " + process.env.PORT))
