import express from 'express';
import isAuthenticated from '../middleware/isAuthenticated.js';
import { getAdminJobs, getAllJobs ,getJobById,postJobs} from '../Controllers/job.controller.js';

const router = express.Router();

router.route("/post").post(isAuthenticated,postJobs)
router.route("/get").get(isAuthenticated,getAllJobs)
router.route("/get/:id").get(isAuthenticated,getJobById)
router.route("/getAdminJobs").get(isAuthenticated,getAdminJobs)

export default router; 