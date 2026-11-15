const authController=require('../controller/auth.controller.js')
const express=require('express');
const router=express.Router();
const tokenVerification=require('../middlewares/TokenVerificaton.cjs')
const mentorController=require("../controller/mentor.controller.js");
const  zodValidator = require('../middlewares/zodValidation.middleware.js');
const userLoginSchema = require('../validators/loginSchema.js');
const userRegisterSchema = require('../validators/userSchema.js');
const asyncHandler = require('../middlewares/asyncHandler.middleware.js');



router.post('/user/register',zodValidator(userRegisterSchema),asyncHandler(authController.Register));
router.post('/user/login',zodValidator(userLoginSchema),asyncHandler(authController.Login));
router.get('/logincheck',tokenVerification, authController.loginCheck)
router.post('/user/logout',authController.logout);
router.post('/mentor/register',tokenVerification,mentorController.newMentor)

module.exports=router;