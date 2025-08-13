const mongoose = require("mongoose");

const cartSchema = mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
  items: [
    {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
            required: true,
        }
    }
  ]
});

//FOR CHANING _id to id{
cartSchema.virtual("id").get(function () {
  return this._id.toHexString();
});

cartSchema.set("toJSON", {
  virtuals: true,
});


exports.Cart = mongoose.model("Cart", cartSchema);
