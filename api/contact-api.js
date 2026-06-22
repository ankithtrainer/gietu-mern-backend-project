const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('../dbconnection/dbcon'); // Adjust path as needed

const ContactInfo = require('../model/contact_details'); // Adjust path as needed

const app = express();
const port = 8000;

app.use(cors());
app.use(express.json());

app.post('/add-contact', async (req, res) => {
  try {
    const body = req.body; 
// taking input from body content giving in postman or thunder

    const newContact = new ContactInfo(body);
    const savedContact = await newContact.save();

    res.status(200).json(savedContact);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});


app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
