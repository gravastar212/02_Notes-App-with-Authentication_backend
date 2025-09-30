"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const validate_1 = require("../middleware/validate");
const authController_1 = require("../controllers/authController");
const router = express_1.default.Router();
router.post("/signup", validate_1.signupValidation, authController_1.registerUser);
router.post("/login", validate_1.loginValidation, authController_1.loginUser);
exports.default = router;
