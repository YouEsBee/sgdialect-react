import * as dictionary from "../controllers/dictionary.controller.js";
import express from "express";

export default (app) => {
    let router = express.Router();

    // create new word
    router.post("/", dictionary.create);

    // get all words
    router.get("/", dictionary.findAll);

    // get single word with ID
    router.get("/:id", dictionary.findOne);

    // update a word with ID
    router.put("/:id", dictionary.update);

    // delete a word with ID
    router.delete("/:id", dictionary.deleteOne);

    // delete all words
    router.delete("/", dictionary.deleteAll);

    // find all published words
    router.get("/published", dictionary.findAllPublished);

    app.use("/api/dictionary", router);
};