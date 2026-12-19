import express from 'express';
import isAuthenticated from '../middleware/isAuthenticated.js';
import { applyjob, getApplicant, getAppliedJob, updatestatus } from '../Controllers/application.controller.js';

const router = express.Router();



router.route('/apply/:id').get(isAuthenticated,applyjob)
router.route('/get').get(isAuthenticated,getAppliedJob)
router.route("/:id/applicant").get(isAuthenticated,getApplicant)
router.route('/update/:id/status').post(isAuthenticated,updatestatus)


export default router;