const mongoose = require("mongoose");

const searchHistorySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    searchInput: {
      name: { type: String, required: true },
      zodiac: { type: String, required: true },
      goal: { type: String, required: true },
      budget: { type: Number, required: true },
    },
    results: {
      primaryMatch: {
        name: String,
        hindiName: String,
        planet: String,
        color: String,
        description: String,
        benefits: String,
        priceRange: {
          min: Number,
          max: Number,
        },
        zodiacs: [String],
        goals: [String],
      },
      premiumPick: {
        name: String,
        hindiName: String,
        planet: String,
        color: String,
        description: String,
        benefits: String,
        priceRange: {
          min: Number,
          max: Number,
        },
        zodiacs: [String],
        goals: [String],
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SearchHistory", searchHistorySchema);
