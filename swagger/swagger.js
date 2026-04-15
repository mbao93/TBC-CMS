const swaggerJSDoc = require('swagger-jsdoc');
const fs = require('fs');
const yaml = require('js-yaml'); // Import the js-yaml library

// Define Swagger JSDoc options
const options = {
  swaggerDefinition: {
    openapi: '3.0.1',
    info: {
      title: 'TBC Mgt API Doc',
      version: '1.0.0',
      description: 'TBC backend Management.',
      license: {
        name: "TTCL",
        url: "https://ttcl.co.tz",
    },
    contact: {
      name: "TTCL - Developers",
      url: "https://ttcl.co.tz",
      email: "boniphacemkindi@gmail.com",
    },
  },
  servers: [
    {
      url: "http://10.25.12.55:5747/tbc/v1",
    },
    {
      url: "http://localhost:5747/tbc/v1",
    }
  ],
},
  //apis: ['./def/*.js'], // Specify the path to your Express router file
  apis: ['./def/**/*.js'],
};

// Initialize Swagger JSDoc
const swaggerSpec = swaggerJSDoc(options);

// Convert the Swagger JSON to YAML
const swaggerYAML = yaml.dump(swaggerSpec, { indent: 2 }); // Adjust indentation as needed


// Save the Swagger JSON to a file
fs.writeFileSync('./swagger/swagger.json', JSON.stringify(swaggerSpec, null, 2));

// Save the Swagger YAML to a file
fs.writeFileSync('./swagger/swagger.yaml', swaggerYAML);


// console.log('Swagger JSON file has been generated.');
console.log('Swagger YAML file has been generated.');

module.exports = swaggerSpec;