const { default: mongoose } = require("mongoose");

const ProductSchema = new mongoose.Schema({
  id: Number,
  name: String,
  price: Number,
  description : String,
  image : String,
  rating : Number,
  offer: Number,
  oldPrice : Number,
  category : String

});

module.exports = ProductSchema;