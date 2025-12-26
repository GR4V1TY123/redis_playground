import express from "express"
import { client } from "./client.js";

const app = express();

app.use(express.json())


app.get('/', async (req, res) => {
    try {
        const cache = await client.get('todos');
        if (cache) {
            console.log("cache hit");
            return res.status(200).json(JSON.parse(cache));
        }
        console.log("cache miss");

        const response = await fetch("https://jsonplaceholder.typicode.com/todos")
        const data = await response.json();

        await client.set('todos',  JSON.stringify(data))
        await client.expire('todos', 15);

        return res.status(200).json(data)
    } catch (error) {
        console.log(error);

    }
})


app.listen(3000, () => {
    console.log("Server started at port 3000 ................");
})