import { model, Schema } from "mongoose";

const addressSchema = new Schema(
  {
    building: { type: String },
    coord: {
      0: { type: Number },
      1: { type: Number },
    },
    street: { type: String },
    zipcode: { type: Number },
  },
  { _id: false },
);
const gradesSchema = new Schema({
  date: { type: Date },
  grade: { type: String },
  score: { type: Number },
});

const restaurantSchema = new Schema(
  {
    address: { type: addressSchema },
    borough: { type: String },
    cuisine: { type: String },
    name: { type: String },
    grades: { type: gradesSchema },
    restaurant_id: { type: Number },
  },

  {
    collection: "restaurants",
  },
);

const Restaurant = model("Restaurant", restaurantSchema);

export default Restaurant;
