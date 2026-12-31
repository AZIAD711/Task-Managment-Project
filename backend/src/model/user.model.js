import { model, Schema } from "mongoose";
import { UserRole } from "../common/enum/user-role.js";
import { SystemProvider } from "../common/enum/system-provider.js";
import { StatusAccount } from "../common/enum/status-account.js";

const noData = "No data provided!";

// USER SCHEMA
const userSchema = new Schema(
  {
    // FULL NAME
    fullName: {
      type: String,
      minlength: 3,
      maxlength: 100,
      trim: true,
      required: true,
    },

    // EMAIL
    email: {
      type: String,
      maxlength: 100,
      trim: true,
      unique: true,
      required: true,
    },

    // PASSWORD
    password: {
      type: String,
      minlength: 6,
      maxlength: 6,
      trim: true,
      required: true,
      get() {
        return "******";
      },
    },
    // PHONE NUMBER
    phoneNumber: {
      type: String,
      minlength: 11,
      maxlength: 11,
      default: noData,
    },
    // PROFILE IMAGE
    profileImage: {
      type: String,
      default: noData,
    },
    // ROLE 
    role: {
      type: String,
      enum: Object.values(UserRole),
      default: UserRole.USER
    },
    // PROVIDER 
    provider : {
      type : String,
      enum : Object.values(SystemProvider),
      default : SystemProvider.OWN
    },
    // STATUS ACCOUNT 
    statusAccount : {
      type : String,
      enum: Object.values(StatusAccount),
      default : StatusAccount.ACTIVE
    }
  },
  {
    strict: true,
    strictQuery: true,
    timestamps: true,
    collection: "user_data",
    toJSON: { getters: true, virtuals: true },
    toObject: { getters: true, virtuals: true },
    versionKey: "version",
  }
);

const userModel = model("User", userSchema);

export default userModel;