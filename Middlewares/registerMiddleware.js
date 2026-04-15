'use strict';


const bcrypt = require('bcrypt');
const Db = require('../db/dboperations'); // Import your database operations module
const config = require('../config/dbconfig');
const sql = require('mssql');
const { Content, department } = require('../models');
require('dotenv').config();
const jwt = require('jsonwebtoken');

async function registerMiddleware(req, res, next) {
  try {
    // Extract user registration data from the request body
    const {
      FirstName,
      LastName,
      Password,
      Email,
      ProfilePhoto,
      Phone,
      DepartmentID,
      officeLocation,
      StatusID,
      CreatedBy,
    } = req.body;

    // Validate user input (add more validation as needed)
    if (!(Email && Password && FirstName && LastName)) {
      return res.status(400).json({ error: 'All input is required' });
    }

    // Check if the user already exists in your database
      //const userExistsQuery = `SELECT * FROM YourUserTable WHERE Email = @Email`;
      let pool = await sql.connect(config);
      let userExistsQuery = `select * from tbc.dbo.tblUser a where a.Email=@Email`;
      let userExistsResult = await pool
        .request()
        .input('Email', sql.NVarChar, Email)
        .query(userExistsQuery);

      console.log(userExistsResult.recordset);
      if (userExistsResult.recordset.length > 0) {
        return res.status(409).json({ error: 'User Already Exists. Please Login' });
      }


    // Encrypt the user's password using bcrypt
    const encryptedPassword = await bcrypt.hash(Password, 10);

    // Create an object containing the user registration details
    const userData = {
      FirstName,
      LastName,
      Password: encryptedPassword,
      Email: Email.toLowerCase(),
      ProfilePhoto,
      Phone,
      DepartmentID,
      OfficeLocation: officeLocation,
      StatusID,
      CreatedBy,
    };

    // Attach user registration details to the request for later use in the route handler
    req.userData = userData;


    // Create token
    const token = jwt.sign(
      { email: userData.Email },
      process.env.TOKEN_KEY,
      {
        expiresIn: '2h',
      }
    );

     // Save the token in the user data
    userData.token = token;

    // Continue to the next middleware or route handler
    next();
  } catch (error) {
    // Handle any errors that occur during registration
    console.error('Error in registration middleware:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = registerMiddleware;
