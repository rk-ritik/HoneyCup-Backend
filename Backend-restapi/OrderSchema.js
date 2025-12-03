const { default: mongoose } = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    items: [
      {
        id: Number,
        name: String,
        price: Number,
        image : String,
        offer: Number,
        oldPrice : Number,
        quantity: Number,
        category : String
      },
    ],

    totalAmount: {
      type: Number,
      required: true,
    },

    Orderdate: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = orderSchema;