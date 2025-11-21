import express from 'express';
import { getPackages, getPackageDetail } from '../controllers/packageController.js'; 
import { getAllMenus } from '../controllers/menuController.js';

const router = express.Router();

// Packages Routes
router.get('/packages', getPackages); 

router.get('/packages/:id', getPackageDetail); 

// Menus Routes
router.get('/menus', getAllMenus);

export default router;