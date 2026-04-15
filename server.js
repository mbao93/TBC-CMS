const express = require('express');
const randomId = require('random-id');
require('dotenv').config();
const cors = require('cors');


const router = require('./controllers/Routes/routes'); // Import the 'routes' module
const BaseUriRouter = require('./controllers/Routes/BaseUriRoutes');
const app = express();
const bodyParser = require('body-parser');
const fs = require('fs');

// Swagger documentation
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger/swagger.json'); // Reference to the Swagger documentation file
const customCss = fs.readFileSync(process.cwd() + '/swagger/swagger.css', 'utf8'); // Removed unnecessary parentheses

const morgan = require('morgan')
app.use(morgan('dev'))

// Serve Swagger documentation using app.use, not router.use
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Define an array of allowed origins
// const allowedOrigins = ['http://10.49.0.98:5000', 'https://api.portal.co.tz', 'https://fiber.ttcl.co.tz', 'http://10.1.1.1:4001'];

// // Configure CORS options to allow requests from multiple origins
// const corsOptions = {
//   origin: (origin, callback) => {
//     // Check if the request's origin is in the list of allowed origins
//     if (allowedOrigins.includes(origin)) {
//       callback(null, true);
//     } else {
//       callback(new Error('Not allowed by CORS'));
//     }
//   },
//   methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
//   optionsSuccessStatus: 204,
// };

// // Use the CORS middleware with the specified options
// app.use(cors(corsOptions));

// // Set CORS headers (You can keep this for additional security)
// app.use((req, res, next) => {
//   // Dynamically set the allowed origin based on the request's origin
//   const requestOrigin = req.headers.origin;
  
//   if (allowedOrigins.includes(requestOrigin)) {
//     res.header('Access-Control-Allow-Origin', requestOrigin);
//   }
  
//   res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
//   next();
// });


// // Configure CORS options to allow requests from 'http://10.49.0.98:5000'
const corsOptions = {
  origin: '*',
  methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
  optionsSuccessStatus: 204,
};

// Use the CORS middleware with the specified options
app.use(cors(corsOptions));

// Set CORS headers (You can keep this for additional security)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*'); // Replace with your origin
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
  next();
});



app.use(bodyParser.json());
//app.use('/api', router);

app.use('/tbc/v1', router);
app.use('/tfiber/v1', BaseUriRouter);

const port = process.env.PORT || 5747;
app.listen(port, () => {
  console.log('Order API is running at ' + port);
});