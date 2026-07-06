import express from "express";
import type {Express, Request, Response} from "express";


const app: Express = express();

app.get('/ping', (req: Request, res: Response) => {
    const x = req;
    console.log(x, "this is the value of request object");
    res.json({
        message: "Hello from server"
    })
})

app.listen(3000, () => {
    console.log("App is listening on port no. ", 3000);
})