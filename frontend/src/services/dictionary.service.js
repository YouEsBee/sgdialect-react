import axios from "axios";

const http = axios.create({
    baseURL: "http://localhost:8080/api",
    headers: {
        "Content-Type": "application/json",
    },
});

const getAll = () => {
    return http.get("/dictionary");
};

const get = (id) => {
    return http.get(`/dictionary/${id}`);
};

const create = (data) => {
    return http.post("/dictionary", data);
};

const update = (id, data) => {
    return http.put(`/dictionary/${id}`, data);
};

const remove = (id) => {
    return http.delete(`/dictionary/${id}`);
};

const removeAll = () => {
    return http.delete('/dictionary');
};


// by title (pronounciation) (req.query.title)
const findByTitle = (searchTitle, searchBy) => {
    return http.get(`/dictionary?search=${searchTitle}&category=${searchBy}`);
};

export default {
    getAll,
    get,
    create,
    update,
    remove,
    removeAll,
    findByTitle,
};