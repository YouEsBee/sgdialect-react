import express from "express";
import cors from "cors";
import db from "./models/index.js";
import dictionaryRoutes from "./routes/dictionary.routes.js";

const app = express();

const corsOptions = {
    origin: "http://localhost:5173",
};

app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// To see if routing works with a message
app.get("/", (req,res) => {
    res.json({
        message: "Welcome to the SG Dialect Dictionary Backend!"
    });
});

// Routes
dictionaryRoutes(app);

// Sync database
db.sequelize.sync({alter: true}).then(() => {
    console.log("Synced database.");
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}.`)
});