const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
    }
});


if (typeof passportLocalMongoose === "function") {
    userSchema.plugin(passportLocalMongoose);
} else {
    userSchema.plugin(passportLocalMongoose.default); // Extracts the nested ESM function wrapper
}

module.exports = mongoose.model('User', userSchema);
