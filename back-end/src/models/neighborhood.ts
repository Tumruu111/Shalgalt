import { model, Schema } from "mongoose";

const neighborhoodSchema = new Schema(
  {
    geometry: {
      coordinates: {
        0: { type: Number },
        1: { type: Number },
      },
      name: { type: String },
    },
  },
  {
    collection: "neighborhood",
  },
);

const Neighborhood = model("Neighborhood", neighborhoodSchema);

export default Neighborhood;
