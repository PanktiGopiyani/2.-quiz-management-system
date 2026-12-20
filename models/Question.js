
const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema(
  {
    quiz: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Quiz",
      required: true
    },

    questionText: {
      type: String,
      required: true,
      trim: true
    },

    options: {
      type: [
        {
          type: String,
          required: true,
          trim: true
        }
      ],

      validate: {
        validator: function (options) {
          return (
            options.length === 4 &&
            options.every(option => option.length > 0)
          );
        },

        message: "Exactly four non-empty options are required."
      }
    },

    correctAnswer: {
      type: String,
      required: true,
      trim: true
    },

    marks: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    }
  },
  {
    timestamps: true
  }
);

// Correct answer must match one of the four options
questionSchema.pre("validate", function () {
  if (
    this.options &&
    this.correctAnswer &&
    !this.options.includes(this.correctAnswer)
  ) {
    this.invalidate(
      "correctAnswer",
      "Correct answer must match one of the four options."
    );
  }
});

module.exports = mongoose.model("Question", questionSchema);
