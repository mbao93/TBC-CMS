'use strict';


const Db = require('../db/dboperations'); // Import your database operations module
const config = require('../config/dbconfig');
const sql = require('mssql');
const { Content, department } = require('../models');
require('dotenv').config();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

async function resetpassword(req, res, next) {
  try {
    // Extract user registration data from the request body
    const { identifier, NewPassword } = req.body;

    // Validate user input (add more validation as needed)
    if (!(identifier && NewPassword)) {
      return res.status(400).json({ error: 'All input is required' });
    }

    // Check if the user already exists in your database
      //const userExistsQuery = `SELECT * FROM YourUserTable WHERE Email = @Email`;
    //   let pool = await sql.connect(config);
    //   let userExistsQuery = `SELECT * FROM [dbo].[tblStaff] a WHERE a.Login = @identifier OR a.Email = @identifier;`;
    //   let userExistsResult = await pool
    //     .request()
    //     .input('identifier', sql.NVarChar, identifier)
    //     .query(userExistsQuery);

    //   console.log(userExistsResult.recordset);
    //   if (userExistsResult.recordset.length < 1) {
    //     return res.status(409).json({ error: 'User doesnot exist, Please Register' });
    //   }

    // Encrypt the user's password using bcrypt
    const encryptedPassword = await bcrypt.hash(NewPassword, 10);

    // Create an object containing the user registration details
    const userData = {
      identifier,
      NewPassword: encryptedPassword,
    };

    // Attach user registration details to the request for later use in the route handler
    req.userData = userData;

    // // Create token
    // const token = jwt.sign(
    //   { email: userData.Email },
    //   process.env.TOKEN_KEY,
    //   {
    //     expiresIn: '2h',
    //   }
    // );

    //  // Save the token in the user data
    // userData.token = token;

    // Continue to the next middleware or route handler
    next();
  } catch (error) {
    // Handle any errors that occur during registration
    console.error('Error in registration middleware:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
}

module.exports = resetpassword;
