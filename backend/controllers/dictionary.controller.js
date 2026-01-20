import db from "../models/index.js";

// Sequelize to carry out complex operations in sql
const Op = db.Sequelize.Op;
const Dictionary = db.dictionary;

// Create and save a new dialect word
export const create = (req, res) => {
    if (!req.body.title) {
        req.status(400).send({
            message: "Dialect word cannot be empty!",
        });
        return;
    }

    // Create a dialect word
    const word = {
        dialect: req.body.dialect,
        title: req.body.title,
        en: req.body.en,
        cn: req.body.cn,

        // req.body.published exists, use that value, otherwise set to false by default
        published: req.body.published ? req.body.published : false,
    }

    // Save dialect word in database
    Dictionary.create(word)
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            res.status(500).send({
                message: error.message || "An error occured while adding the dialect word.",
            });
        });
};

// Retrieve all dialect words
export const findAll = (req, res) => {
    // Filter conditions via query parameters search and category
    const search = req.query.search;
    const category = req.query.category;

    let condition = null;

    // title ?        checks whether the title variable is truthy
    // [Op.like]      tells database to perform a partial match search rather than exact match
    // %${title}%     % symbols are SQL wildcards, will find any record where title contains the thing in const title
    if (search && category) {
        condition = {
            [category]: { [Op.iLike]: `%${search}%`},
        };
    } else if (search) {
        // Fallback if no category provided
        condition = {title:{[Op.iLike]: `%${search}%`}};
    }

    Dictionary.findAll({ where: condition })
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            res.status(500).send({
                message: error.message || "An error occured while retrieving the words in the dictionary."
            });
        });
};

// // Retrieve all dialect words
// export const findAll = (req, res) => {
//     // Allow a filter condition via query parameter
//     const title = req.query.title;

//     // title ?        checks whether the title variable is truthy
//     // [Op.like]      tells database to perform a partial match search rather than exact match
//     // %${title}%     % symbols are SQL wildcards, will find any record where title contains the thing in const title
//     const condition = title ? { title: {[Op.like]: `%${title}%`}} : null;

//     Dictionary.findAll({ where: condition })
//         .then((data) => {
//             res.send(data);
//         })
//         .catch((error) => {
//             res.status(500).send({
//                 message: error.message || "An error occured while retrieving the words in the dictionary."
//             });
//         });
// };

// Find a single word by ID
export const findOne = (req, res) => {
    const id = req.params.id;

    Tutorial.findByPk(id)
        .then((data) => {
            if (data) {
                res.send(data);
            } else {
                res.status(404).send({
                    message: `Cannot find word with id=${id}.`,
                });
            }
        })
        .catch((error) => {
            res.status(500).send({
                message: "Error retrieving Tutorial with id=" + id,
            });
        });
};

// Update a word by ID
export const update = (req, res) => {
    const id = req.params.id;

    // Update word with specified ID
    Tutorial.update(req.body, {
        where: {id:id},
    })
        .then((num) => {

            // Verify that exactly one record was changed in the database
            if (num === 1) {
                res.send({
                    message: "Dialect word was updated successfully."
                });
            } else {
                res.send({
                    message: `Cannot update dialect word with id=${id}. Either word was not found or req.body is empty!`
                });
            }
        })
        .catch((error) => {
            res.status(500).send({
                message: "Error updating word with id=" + id,
            });
        });
}

// Delete one of the dialect words by ID
export const deleteOne = (req, res) => {
    const id = req.params.id;

    Dictionary.destroy({
        where: {id:id},
    })
        .then((num) => {
            if (num === 1) {
                res.send({
                    message: "Dialect word deleted successfully!",
                });
            } else {
                res.send({
                    message: `Failed to delete dialect word with id=${id}.`,
                });
            }
        })
        .catch((error) => {
            res.status(500).send({
                message: "Failed to delete dialect word with id=" + id,
            });
        });
};

// Delete all words in the dictionary
export const deleteAll = (req, res) => {
    Dictionary.destroy({
        where: {},
        truncate: false,
    })
        .then((nums) => {
            res.send({
                message: `${nums} dialect words were deleted successfully!`,
            })
        })
        .catch((error) => {
            res.status(500).send({
                message: error.message || "An error occurred while deleting all dialect words.",
            });
        });
};

// Find all published words
export const findAllPublished = (req, res) => {
    Dictionary.findAll({ where: {published: true}})
        .then((data) => {
            res.send(data);
        })
        .catch((error) => {
            res.status(500).send({
                message: error.message || "An error occurred while retrieving all published words.",
            });
        });
};