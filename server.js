const express = require("express");
const axios = require("axios");

const app = express();
const port = 3000;

//API route
app.get("/api/fun-fact", async (req, res) => {
    try {
        //request data from external API
        const response = await axios.get("https://uselessfacts.jsph.pl/api/v2/facts/random");
         //extract the fact text
         const fact = response.data.text;
         //send formatted resonse
         res.json({ fact });
    } catch (error) {
        console.error("Error fectching fact:", error.message);
        res.status(500).json({ error: "Error fectching fact" });
    }
    });
//start server
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});