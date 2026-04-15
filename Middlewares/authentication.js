'use strict';

const jwt = require('jsonwebtoken');
const config = require('../config/dbconfig');
const sql = require('mssql');

async function authentication(request, response, next) {
  try {
    // Extract the token from the request headers or wherever it's sent
    const token = request.headers.authorization;

    // console.log("My TOKEN IS(FROM NEEMA): ",request.headers.authorization);
    // console.log("My TOKEN IS(FROM NEEMA): ",request.headers);
    // Check if the token is not provided
    if (!token) {
      return response.status(401).json({ error: 'Token is required' });
    }

    // Verify the token using the secret key
    //console.log("My TOKEN IS: ", process.env.TOKEN_KEY)
    const decoded = jwt.verify(token, process.env.TOKEN_KEY);

    // The decoded object now contains the payload (e.g., Login)
    let Login = decoded.Login;

    // Use the Login to check if the user exists in your database
    let pool = await sql.connect(config);
    const userExistsQuery = `SELECT a.Login ,a.FirstLogIn FirstLogIn FROM [dbo].[tblStaff] a WHERE a.Login = @Login`;
    const userExistsResult = await pool
      .request()
      .input('Login', sql.VarChar, Login)
      .query(userExistsQuery);

      console.log("The First Array: ", userExistsResult);
      console.log("The FirstLogin Result: ",userExistsResult.recordset[0].FirstLogIn);

    // Check if the query returned any rows
    if (!userExistsResult.recordset || userExistsResult.recordset.length === 0 || userExistsResult.recordset[0].FirstLogIn === 'YES') {
      return response.status(401).json({ error: 'Unauthorized' });
    }

    // Attach the user object to the request for use in route handlers
    // request.user = {
    //   Login: Login,
    // };

    // Continue to the next middleware or route handler
    next();
  } catch (error) {
    // Handle any errors (e.g., token expired, invalid token)
    console.error('Error in login middleware:', error);
    response.status(401).json({ error: 'Unauthorized' });
  }
}

module.exports = authentication;
