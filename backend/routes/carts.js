const { Cart } = require("../models/cart")
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

router.get(`/:email`, async (req, res) => {
    const email = req.params.email;
    console.log("email", email);
    if (!email) {
      return res.status(400).json({ error: 'Email is required' });
    }
    try {
        const cart = await Cart.findOne({ email }).populate("items.product");
        if (!cart) {
          return res.status(404).json({ error: 'Cart not found' });
        }
        res.json(cart);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal Server Error' });
    }
});


const addToCart = async (email, productId) => {
    try {
        const cart = await Cart.findOne({ email });
        if (!cart) {
            const newCart = new Cart({ email, items: [{ product: productId }] });
            await newCart.save();
            return newCart;
        }
  
        const itemIndex = cart.items.findIndex(item => item.product.toString() === productId.toString());
        if (itemIndex === -1) {
            cart.items.push({ product: productId });
        } else {
            // cart.items[itemIndex].quantity += quantity;
        }
        await cart.save();
        return cart;
    } catch (err) {
        console.error(err);
        throw err;
    }
};

// ADDING A CART ITEM
router.post('/add', async (req, res) => {
    try {
      const { email, productId } = req.body;
      const cart = await addToCart(email, productId );
      res.json(cart);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Internal Server Error' });
    }
});


router.post('/remove', async (req, res) => {
    try {
      const { email, productId } = req.body;
  
      // Find the Cart document with the specified email
      const cart = await Cart.findOne({ email });
      if (!cart) {
        return res.status(404).json({ message: 'Cart not found' });
      }
  
      // Find the item with the specified productId
      const itemIndex = cart.items.findIndex(item => item.product.toString() === productId.toString());
      if (itemIndex === -1) {
        return res.status(404).json({ message: 'Item not found in cart' });
      }
  
      // Remove the item from the cart
      cart.items.splice(itemIndex, 1);
      await cart.save();
  
      res.json(cart);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: 'Internal Server Error' });
    }
  });


module.exports = router;
