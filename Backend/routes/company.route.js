import express from 'express';
import { getCompany, getcompanyById, registerCompany, updateCompany } from '../Controllers/company.controller.js';
import isAuthenticated from '../middleware/isAuthenticated.js';
import { singleUpload } from '../middleware/multer.js';

const router = express.Router();



router.route('/get').get(isAuthenticated,getCompany)
router.route('/get/:id').get(isAuthenticated,getcompanyById)
router.route("/register").post(isAuthenticated,registerCompany)
router.route('/update/:id').put( singleUpload,isAuthenticated,updateCompany)


export default router;