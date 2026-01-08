const mongoose = require("mongoose");

const IconSchema = new mongoose.Schema(
  {
    title: String,
    subtitle: String,
    icon_url: String,
  },
  { _id: false }
);

const CardSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["FULL_WIDTH", "HALF_WIDTH"],
    },
    title: String,
    subtitle: String,
    icon: String,
    header: IconSchema,
    footer: {
      left_section: IconSchema,
      right_section: IconSchema,
    },
    isComingSoon: Boolean,
  },
  { _id: false }
);

const SessionSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    image: String,
  },
  { _id: false }
);

const HomePageSchema = new mongoose.Schema(
  {
    header: {
      title: String,
    },
    cards: [CardSchema],
    sessions: {
      top_5_sessions: [SessionSchema],
    },
    refer_and_earn: {
      is_enabled: Boolean,
      os: { type: String, enum: ["ANDROID", "IOS"] },
      gif_url: String,
      header: { title: String },
      sub_header: {
        title: String,
        description: String,
        cta_text: String,
      },
    },
    disclaimer: {
      title: String,
      description: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("HomePage", HomePageSchema);
