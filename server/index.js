import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
const port = 3000;

app.use(cors());

app.get("/", (req, res) => {
    res.send("Welcome to my server!");
});

app.get("/fetch-html", async (req, res) => {
    let url = req.query.url || "https://www.rossmann.pl/kategoria/pielegnacja-i-higiena/twarz/pielegnacja-twarzy/kremy-do-twarzy,13049";

    if (req.query.page) {
        url = `https://www.rossmann.pl/kategoria/pielegnacja-i-higiena/twarz/pielegnacja-twarzy/kremy-do-twarzy,13049?Page=${req.query.page}`;
    }

    try {
        const response = await axios.get(url);
        res.send(response.data);
    } catch (error) {
        console.error("Error fetching HTML:", error.message);
        res.status(500).send("Error fetching HTML");
    }
});

// pozwalamy testom importować `app` bez uruchamiania serwera
export { app };

if (process.env.NODE_ENV !== "test") {
    app.listen(port, () => {
        console.log(`Server is running on port ${port}`);
    });
}
