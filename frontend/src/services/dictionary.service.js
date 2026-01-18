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

const findByTitle = (title) => {
    return http.get(`/dictionary?title=${title}`);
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