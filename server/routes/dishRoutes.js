const express = require('express');
const router = express.Router();
const Dish = require('../models/dish');

// GET all dishes
router.get('/', async (req, res) => {
  const dishes = await Dish.find();
  res.json(dishes);
});

// POST new dish
router.post('/', async (req, res) => {
  const newDish = new Dish(req.body);
  await newDish.save();
  res.status(201).json(newDish);
});

module.exports = router;