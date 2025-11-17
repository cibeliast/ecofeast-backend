import express from 'express';
import { getPackages, getPackageDetail } from '../controllers/packageController.js'; 

const router = express.Router();

router.get('/packages', getPackages); 

router.get('/packages/:id', getPackageDetail); 

export default router;