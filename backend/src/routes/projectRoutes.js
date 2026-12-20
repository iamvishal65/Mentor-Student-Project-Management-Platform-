const express=require('express');
const router=express.Router();
const tokenVerification=require('../middlewares/TokenVerificaton.cjs')
const projectRoute=require('../controller/Project.controller');
const asyncHandler = require('../middlewares/asyncHandler.middleware');

router.post('/create',tokenVerification,asyncHandler(projectRoute.CreateProject))
router.get('/projectById',tokenVerification,projectRoute.singleProject)
router.get('/getProjects',tokenVerification,projectRoute.accessUserAllProject)
router.delete('/:id/delete',tokenVerification,asyncHandler(projectRoute.deleteProject))
router.get('/everyProject',projectRoute.everyoneProject);
module.exports=router;