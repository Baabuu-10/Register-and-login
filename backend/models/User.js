import mongoose from 'mongoose';
import validator from 'validator';
import bcrypt from "bcrypt"

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        validate: [validator.isEmail, 'Please enter a valid email address']
    },
    username: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        select: false,
        validate: [
            {
                validator: value => validator.isStrongPassword(value),
                message: 'Password must be at least 8 characters long and include at least one uppercase letter, one lowercase letter, one number, and one symbol'
            }
        ]
    },
},
{timestamps: true}

)



userSchema.pre("save", async function() {
    if (!this.isModified("password")) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (givenPassword) {
    return bcrypt.compare(givenPassword, this.password)
}

const User = mongoose.model('User', userSchema);

export default User;
