const mongoose = require("mongoose")

const connection = (URL) => {
    try{
        mongoose.connect(URL);

        const db = mongoose.connection

        db.once("open", () => {
            console.log("DB Connected");
        })

    }catch(err){
        console.log("DB Connection Error");
    }
}

module.exports = connection;