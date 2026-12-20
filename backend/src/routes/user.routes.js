const express=require('express');
const tokenVerification = require('../services/tokenVerification.js');
const router=express.Router();
const project=require('../controller/Project.controller.js');
const asyncHandler = require('../middlewares/asyncHandler.middleware.js');


router.get('/getCurrentUserData',tokenVerification,asyncHandler(project));
module.exports=router;