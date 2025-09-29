const mongoose = require("mongoose")

const schema = mongoose.Schema({
  Username: { type: String, require: true },
  Age: { type: Number, require: true },
  Email: { type: String, require: true },
  Mobile: { type: Number, require: true },
  Password: { type: String, require: true },
});

const model = mongoose.model("user", schema);

module.exports = model

