"use strict";

const express = require("express");
const router = express.Router();
const bodyParser = require("body-parser");
const fs = require("fs");
const registerMiddleware = require("../../Middlewares/registerMiddleware"); // Import your registration middleware
const loginMiddleware = require("../../Middlewares/loginMiddleware");
const Authorization = require("../../Middlewares/authentication");
const resetpassword = require("../../Middlewares/resetpassword");
const resetpasswordAdmin = require("../../Middlewares/resetpasswordadmin");
const bcrypt = require("bcrypt");
const cors = require("cors");
const corsOptions = require("../../server");
const AccessMiddleware = cors(corsOptions);
const jwt = require("jsonwebtoken");

const morgan = require("morgan");
const app = express();
app.use(morgan("dev"));

router.use((req, res, next) => {
  // Middleware logic here
  next();
});

router.use(bodyParser.json());

// DB Operations
const Db = require("../../db/dboperations");

// Models
const {
  Order,
  User,
  Role,
  UserGroup,
  Category,
  Content,
  department,
  product,
  tag,
} = require("../../models");

const { resolve } = require("path");

// Delete Products
router.route("/addbaseuri").post(async (request, response) => {
  try {
    let addBaseUri = { ...request.body };
    console.log("get data from dashboard: ", addBaseUri);
    let recordsets = await Db.AddBaseUri(addBaseUri);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//spGetAllAdverts
router.route("/getalluris").get(async (request, response) => {
  try {
    let recordsets = await Db.GetAllUri();
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//DeleteUri
router.route("/deleteuri").post(async (request, response) => {
  try {
    let deleteUri = { ...request.body };
    console.log("get data from dashboard: ", deleteUri);
    let recordsets = await Db.DeleteUri(deleteUri);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", recordsets);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: resp,
      error: true,
    });
  }
});

//UpdateUri
router.route("/updateuri").post(async (request, response) => {
  try {
    let updateuri = { ...request.body };
    console.log("get data from dashboard : ", updateuri);
    let recordsets = await Db.UpdateUri(updateuri);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//Tag Routes
// add a new tag
router.route("/addtag").post((request, response) => {
  let addTag = { ...request.body };
  Db.AddTag(addTag).then((data) => {
    response.status(201).json(data);
  });
});

//Delete Tags
router.route("/deletetag").post((request, response) => {
  let deleteTag = { ...request.body };
  Db.DeleteProduct(deleteTag).then((data) => {
    response.status(201).json(data);
  });
});

// get All products
router.route("/getalltags").get((request, response) => {
  Db.GetAllTags().then((data) => {
    response.json(data[0]);
  });
});

// Update Tag
router.route("/updatetag").post((request, response) => {
  let updateTag = { ...request.body };
  Db.UpdateTag(updateTag)
    .then((data) => {
      response.status(200).json(data);
    })
    .catch((error) => {
      response.status(500).json({ error: "Failed to update tag." });
    });
});

//Product routes
// Add a product
router.route("/addproduct").post(async (request, response) => {
  try {
    let addProduct = { ...request.body };
    console.log("get data from dashboard : ", addProduct);
    let recordsets = await Db.AddProduct(addProduct);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// Delete Products
router.route("/deleteproduct").post(async (request, response) => {
  try {
    let deleteProduct = { ...request.body };
    console.log("get data from dashboard: ", deleteProduct);
    let recordsets = await Db.DeleteProduct(deleteProduct);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// get All products
router.route("/getallproducts").get(async (request, response) => {
  try {
    let recordsets = await Db.GetAllProducts();
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//UpdateProduct
router.route("/updateproduct").post(async (request, response) => {
  try {
    let updateProduct = { ...request.body };
    console.log("get data from dashboard : ", updateProduct);
    let recordsets = await Db.UpdateProduct(updateProduct);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//Department ROutes
// Add a new department
router.route("/adddepartment").post(async (request, response) => {
  try {
    let adddepartment = { ...request.body };
    console.log("get data from dashboard: ", adddepartment);
    let recordsets = await Db.AddDepartment(adddepartment);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//Delete Department
router.route("/deletedepartment").post(async (request, response) => {
  try {
    let deleteDepartment = { ...request.body };
    console.log("get data from dashboard: ", deleteDepartment);
    let recordsets = await Db.DeleteDepartment(deleteDepartment);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//Content ROutes
//add content
router.route("/addcontent").post(async (request, response) => {
  try {
    let addContent = { ...request.body };
    console.log("ADD CONTENT DATA : ", addContent);
    let recordsets = await Db.AddContent(addContent);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//GetPackage By ContentID
router.route("/getpackagebycontent").post(async (request, response) => {
  try {
    let getPackageByContent = { ...request.body };
    console.log("ADD CONTENT DATA : ", getPackageByContent);
    let recordsets = await Db.GetPackageByContentID(getPackageByContent);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//getcontentbyID
router.route("/getcontentbyid").post(async (request, response) => {
  try {
    let getcontentid = { ...request.body };
    // console.log('ADD CONTENT DATA : ', getcontentid);
    let recordsets = await Db.GetContentByID(getcontentid);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//Delete Content
router.route("/deletecontent").post((request, response) => {
  let deleteContent = { ...request.body };
  console.log("CONTENT DELETE", deleteContent);
  Db.DeleteContent(deleteContent).then((data) => {
    response.status(201).json(data);
  });
});

// router.route('/getcontentbyid').post(async (request, response) => {
//   try {
//       let getcontentid = { ...request.body };
//       console.log('ADD CONTENT DATA : ', getcontentid);
//       let recordsets = await Db. GetContentByID(getcontentid);
//       let resp = recordsets[0][0];
//       console.log('DATA FROM DB : ', resp);
//       return response.status(200).json({
//           Message: [{ info: 'successfully' }],
//           Status: 0,
//           Data: resp,
//           error: false,
//       });
//   } catch (err) {
//       const errorMessage = err.message || 'An error occurred';
//       return response.status(500).json({
//           Message: errorMessage,
//           Status: 1,
//           Data: [],
//           error: true,
//       });
//   }
//     });

//Get all contents
// router.route('/getallcontent').get((request, response) => {
//       Db.GetAllContents().then((data) => {
//         response.json(data[0]);
//       });
//   });

router.route("/getallcontent").get(async (request, response) => {
  try {
    let recordsets = await Db.GetAllContents();
    let resp = recordsets[0];
    // console.log('DATA FROM DB : ', resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// Update content
router.route("/updatecontent").post(async (request, response) => {
  try {
    let content = { ...request.body }; // Assuming request body contains the updated content data
    console.log(`CONTENT TO BE UPDATED : `, content);
    let recordsets = await Db.UpdateContent(content);
    let resp = recordsets[0];
    console.log(`DATA FROM DB FOR UPDATE :`, resp);
    return response.status(201).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    logger.error({
      message: `userIP=${userIP}, label=AddContent, user=${pld.email}, rsp=${errorMessage}`,
    });
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//RemoveContentFromPackage
router.route("/removecontentpackage").post(async (request, response) => {
  try {
    let content = { ...request.body }; // Assuming request body contains the updated content data
    let recordsets = await Db.RemoveContentFromPackage(content);
    let resp = recordsets[0];
    return response.status(201).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    logger.error({
      message: `userIP=${userIP}, label=AddContent, user=${pld.email}, rsp=${errorMessage}`,
    });
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//Categories ROutes
router.route("/addcategory").post(async (request, response) => {
  try {
    let addCategory = { ...request.body };
    console.log("get most viewed contents : ", addCategory);
    let recordsets = await Db.AddCategory(addCategory);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// delete Category
router.route("/deletecategory").post(async (request, response) => {
  try {
    let deleteCategory = { ...request.body };
    console.log("get most viewed contents : ", deleteCategory);
    let recordsets = await Db.DeleteCategory(deleteCategory);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// get All category
// router.route('/getallcategory').get((request, response) => {
//   Db.GetAllCategories().then((data) => {
//     response.json(data[0]);
//   });
// });

router.route("/getallcategory").get(async (request, response) => {
  try {
    let recordsets = await Db.GetAllCategories();
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

router.route("/updatecategory").post(async (request, response) => {
  try {
    let updateCategory = { ...request.body };
    console.log("get most viewed contents : ", updateCategory);
    let recordsets = await Db.UpdateCategory(updateCategory);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// ROLES
// Get all group roles
router.route("/getallgrouproles").get((request, response) => {
  Db.GetAllGroupRoles().then((data) => {
    response.json(data[0]);
  });
});

// Add a new role
router.route("/addrole").post((request, response) => {
  let addRole = { ...request.body };
  Db.AddRole(addRole).then((data) => {
    response.status(201).json(data);
  });
});

// Assign a new role to a user
router.route("/assignrole").post((request, response) => {
  let assignRole = { ...request.body };
  Db.AssignRole(assignRole).then((data) => {
    response.status(201).json(data);
  });
});

// Delete a role
router.route("/deleteRole").post((request, response) => {
  let deleteRole = { ...request.body };
  Db.DeleteRole(deleteRole).then((data) => {
    response.status(201).json(data);
  });
});

// GROUPS
// Get all groups
router.route("/getallgroups").get((request, response) => {
  Db.getAllGroups().then((data) => {
    response.json(data[0]);
  });
});

// Delete a user group
router.route("/deleteusergroup/:id").post((request, response) => {
  Db.deleteUserGroup(request.params.id).then((data) => {
    response.json(data[0]);
  });
});

// Add a user group
router.route("/addusergroup").post((request, response) => {
  let userGroup = { ...request.body };
  Db.addUserGroup(userGroup).then((data) => {
    response.status(201).json(data);
  });
});

// USERS
// add new user
router.route("/adduser").post(
  registerMiddleware, // Registration middleware
  async (req, res) => {
    try {
      // The user registration details are already attached to the request by the middleware
      const newUser = req.userData;
      // Perform user registration logic using Db.UserInsert function
      const userInsertResult = await Db.UserInsert(newUser);
      // You can create an object that contains both the result and any other data you want to send
      const responseObj = { data: userInsertResult[0][0] };
      // Respond with the result or any other logic you want to perform
      res.status(201).json(responseObj);
    } catch (error) {
      console.error("Error adding a new user:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  }
);

//Assign a user to a group
router
  .route("/assignusertogroup")
  .post(loginMiddleware, async (request, response) => {
    let assignUserToGroup = { ...request.body };
    Db.AssignUserToGroup(assignUserToGroup).then((data) => {
      response.status(201).json(data);
    });
  });

//getuserbyusername
router.route("/getusername").post(async (req, res) => {
  try {
    // The user registration details are already attached to the request by the middleware
    console.log("Data from Front end", req.body);
    const { UserName } = req.body;

    const LoginUser = {
      UserName,
    };

    req.LoginUser = LoginUser;

    // Perform user registration logic using Db.UserInsert function
    const userLoginResult = await Db.GetUserByUserName(LoginUser);
    // You can create an object that contains both the result and any other data you want to send

    // Respond with the result or any other logic you want to perform
    res.status(201).json(userLoginResult[0]);
  } catch (error) {
    console.error("Error Displaying user info:", error);
    res.status(500).json({ error: error });
  }
});

//login (accept UserName or Email as login identifier)
router.post("/login", AccessMiddleware, async (req, res) => {
  try {
    console.log(req.body);
    const { UserName, Email, Password } = req.body;
    const loginId = UserName || Email;

    if (!(loginId && Password)) {
      res.status(400).send("UserName or Email and Password are required");
      return;
    }

    req.LoginUser = { UserName: loginId, Email: loginId };

    // Try by username first, then by email (so login works with either)
    let userInfo = await Db.GetUserByUserName({ UserName: loginId });
    let retrievedUser = userInfo?.[0]?.[0];
    if (!retrievedUser) {
      userInfo = await Db.GetUserByEmail({ Email: loginId });
      retrievedUser = userInfo?.[0]?.[0];
    }

    if (retrievedUser) {
      const retrievedPassword = retrievedUser.Password;

      console.log("Password from DB : ", retrievedPassword);
      console.log("Provided Password:", Password);
      // Check if the user exists and the provided password is correct
      if (await bcrypt.compare(Password, retrievedPassword)) {
        const token = jwt.sign(
          { id: retrievedUser.id, UserName: retrievedUser.UserName || retrievedUser.Email || loginId },
          process.env.TOKEN_KEY,
          {
            expiresIn: "2h",
          }
        );
        // Save the user's token
        retrievedUser.token = token;
        console.log("Token generated: ", token);

        // Respond with a JSON object containing the user's data and token
        res.status(200).json(retrievedUser);
      } else {
        // If the password is incorrect, respond with an error
        res.status(400).send("Invalid Credentials");
      }
    } else {
      // If the user doesn't exist, respond with an error
      res.status(400).send("User not found");
    }
  } catch (err) {
    console.error(err);
    res.status(500).send("Internal Server Error"); // Handle unexpected errors
  }
  // Our login logic ends here
});

// getallusers
router.route("/getallusers").get(async (request, response) => {
  try {
    let recordsets = await Db.Getallusers();
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// Get All User Status
router.route("/getalluserstatus").get(async (request, response) => {
  try {
    let recordsets = await Db.GetAllUserStatus();
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// AddUser Status
router.route("/adduserstatus").post(async (request, response) => {
  try {
    let addUserStatus = { ...request.body };
    console.log("updateUserStatus: ", addUserStatus);
    let recordsets = await Db.AddUserStatus(addUserStatus);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// UpdateUserStatus
router.route("/updateuserstatus").post(async (request, response) => {
  try {
    let updateUserStatus = { ...request.body };
    console.log("updateUserStatus : ", addUserStatus);
    let recordsets = await Db.UpdateUserStatus(updateUserStatus);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// Status
//getallstatus
router.route("/getallstatus").get((request, response) => {
  Db.GetAllStatus().then((data) => {
    response.json(data[0]);
  });
});

//DeleteUserStatus
router.route("/deleteuserstatus").post(async (request, response) => {
  try {
    let deleteUserStatus = { ...request.body };
    console.log("ADD PACKAGE : ", deleteUserStatus);
    let recordsets = await Db.DeleteUserStatus(deleteUserStatus);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//reset password
router
  .route("/resetpassword")
  .post(AccessMiddleware, resetpassword, async (req, res) => {
    try {
      // The user registration details are already attached to the request by the middleware
      const resetUser = req.userData;
      //console.log(resetUser);
      // Perform user registration logic using Db.UserInsert function
      const userInsertResult = await Db.ResetUser(resetUser);
      // You can create an object that contains both the result and any other data you want to send
      const responseObj = {
        additionalData: {
          key1: userInsertResult,
          key2: resetUser,
        },
      };
      // Respond with the result or any other logic you want to perform
      res.status(201).json(responseObj);
    } catch (error) {
      console.error("Error adding a new user:", error);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

//reset password admin
router
  .route("/resetpasswordadmin")
  .post(
    AccessMiddleware,
    resetpasswordAdmin,
    Authorization,
    async (req, res) => {
      try {
        // The user registration details are already attached to the request by the middleware
        let resetUserAdmin = req.userData;
        //console.log(resetUser);
        // Perform user registration logic using Db.UserInsert function
        let userInsertResultAdmin = await Db.ResetUserAdmin(resetUserAdmin);
        // You can create an object that contains both the result and any other data you want to send
        const responseObj = {
          additionalData: {
            key1: userInsertResultAdmin,
            key2: resetUserAdmin,
          },
        };
        // Respond with the result or any other logic you want to perform
        res.status(201).json(responseObj);
      } catch (error) {
        console.error("Error adding a new user:", error);
        res.status(500).json({ error: "Internal Server Error" });
      }
    }
  );

//PACKAGES
//add packages
router.route("/addpackage").post(async (request, response) => {
  try {
    let addPackage = { ...request.body };
    console.log("ADD PACKAGE : ", addPackage);
    let recordsets = await Db.AddPackage(addPackage);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//UpdatePackage
router.route("/updatepackage").post(async (request, response) => {
  try {
    let updatePackage = { ...request.body };
    console.log("ADD PACKAGE : ", updatePackage);
    let recordsets = await Db.UpdatePackage(updatePackage);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//delete packages
router.route("/deletepackage").post(async (request, response) => {
  try {
    let deletePackage = { ...request.body };
    console.log("DELETE PACKAGE : ", deletePackage);
    let recordsets = await Db.DeletePackage(deletePackage);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//assign Content To Package
router.route("/assigncontentpackage").post(async (request, response) => {
  try {
    let assignContenttoPackage = { ...request.body };
    console.log("assign content to package : ", assignContenttoPackage);
    let recordsets = await Db.AssignContentToPackage(assignContenttoPackage);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//Get All Packages
router.route("/getallpackages").get(async (request, response) => {
  try {
    let recordsets = await Db.GetAllPackage();
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//GetPackageContents
router.route("/getpackagecontents").post(async (request, response) => {
  try {
    let getPackageContents = { ...request.body };
    console.log("assign content to package : ", getPackageContents);
    let recordsets = await Db.GetPackageContents(getPackageContents);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// CUSTOMERS
// getallcustomers
router.route("/getallcustomers").get(async (request, response) => {
  try {
    let recordsets = await Db.GetAllCustomers();
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//Get No Of Registered Customer By Date
router
  .route("/getnoofregisteredcustomerbydate")
  .post(async (request, response) => {
    try {
      let getNoOfRegisteredCustomerByDate = { ...request.body };
      console.log(
        "get no of registered customer by Date : ",
        getNoOfRegisteredCustomerByDate
      );
      let recordsets = await Db.GetNoOfRegisteredCustomerByDate(
        getNoOfRegisteredCustomerByDate
      );
      let resp = recordsets[0][0];
      console.log("DATA FROM DB : ", resp);
      return response.status(200).json({
        Message: [{ info: "successfully" }],
        Status: 0,
        Data: resp,
        error: false,
      });
    } catch (err) {
      const errorMessage = err.message || "An error occurred";
      return response.status(500).json({
        Message: errorMessage,
        Status: 1,
        Data: [],
        error: true,
      });
    }
  });

//Subscriptions GetNoOfViewsByDatetime
//GetSubscriptionCountByDatetime
router
  .route("/getsubscriptionscountbydatetime")
  .post(async (request, response) => {
    try {
      let getSubscriptionCountByDatetime = { ...request.body };
      console.log(
        "get Subscription Count By Datetime : ",
        getSubscriptionCountByDatetime
      );
      let recordsets = await Db.GetSubscriptionCountByDatetime(
        getSubscriptionCountByDatetime
      );
      let resp = recordsets[0][0];
      console.log("DATA FROM DB : ", resp);
      return response.status(200).json({
        Message: [{ info: "successfully" }],
        Status: 0,
        Data: resp,
        error: false,
      });
    } catch (err) {
      const errorMessage = err.message || "An error occurred";
      return response.status(500).json({
        Message: errorMessage,
        Status: 1,
        Data: [],
        error: true,
      });
    }
  });

// VIEWS
// GetNoOfViewsByDatetime
router.route("/getnoofviewsbydatetime").post(async (request, response) => {
  try {
    let getNoOfViewsByDatetime = { ...request.body };
    console.log("get no of views by date time: ", getNoOfViewsByDatetime);
    let recordsets = await Db.GetNoOfViewsByDatetime(getNoOfViewsByDatetime);
    let resp = recordsets[0][0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//GetMostViewedContents
router.route("/getmostviewedcontents").post(async (request, response) => {
  try {
    let getMostViewedContents = { ...request.body };
    console.log("get most viewed contents : ", getMostViewedContents);
    let recordsets = await Db.GetMostViewedContents(getMostViewedContents);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//UpdateContentViews
router.route("/updatecontentviews").post(async (request, response) => {
  try {
    let updateContentViews = { ...request.body };
    console.log("get most viewed contents : ", updateContentViews);
    let recordsets = await Db.UpdateContentViews(updateContentViews);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

router.route("/getviewspercontent").post(async (request, response) => {
  try {
    let getviewsPerContent = { ...request.body };
    console.log("get most viewed contents : ", getviewsPerContent);
    let recordsets = await Db.GetNoOfViewsPerContentByDatetime(
      getviewsPerContent
    );
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//Sales
//GetSalesPerPackageByDate
router.route("/getsalesperpackage").post(async (request, response) => {
  try {
    let getSalesPerPackageByDate = { ...request.body };
    console.log("get most viewed contents : ", getSalesPerPackageByDate);
    let recordsets = await Db.GetSalesPerPackageByDate(
      getSalesPerPackageByDate
    );
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// Sales Total
router.route("/gettotalsales").post(async (request, response) => {
  try {
    let getSalesByDate = { ...request.body };
    console.log("get most viewed contents : ", getSalesByDate);
    let recordsets = await Db.GetSalesByDate(getSalesByDate);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// Subscriptions Report
//GetSubscriptionsByDatetime
router.route("/getsubscriptionsbydate").post(async (request, response) => {
  try {
    let GetSubscriptions = { ...request.body };
    console.log("get most viewed contents : ", GetSubscriptions);
    let recordsets = await Db.GetSubscriptionsByDatetime(GetSubscriptions);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//GetPaymentsByDatetime
router.route("/getpaymentsbydate").post(async (request, response) => {
  try {
    let GetPayments = { ...request.body };
    console.log("get most viewed contents : ", GetPayments);
    let recordsets = await Db.GetPaymentsByDatetime(GetPayments);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//SearchPayments
router.route("/searchpayments").post(async (request, response) => {
  try {
    let searchPayments = { ...request.body };
    console.log("get most viewed contents : ", searchPayments);
    let recordsets = await Db.SearchPayments(searchPayments);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//GetCustomerDetails
router.route("/getcustomerdetails").post(async (request, response) => {
  try {
    let getCustomerDetails = { ...request.body };
    console.log("get most viewed contents : ", getCustomerDetails);
    let recordsets = await Db.GetCustomerDetails(getCustomerDetails);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//UpdateCustomerDetails
router.route("/updatecustomerdetails").post(async (request, response) => {
  try {
    let updateCustomerDetails = { ...request.body };
    console.log("get most viewed contents : ", updateCustomerDetails);
    let recordsets = await Db.UpdateCustomerDetails(updateCustomerDetails);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//AddAdvert
router.route("/addadverts").post(async (request, response) => {
  try {
    let addAdvert = { ...request.body };
    console.log("get data from Dashboard: ", addAdvert);
    let recordsets = await Db.AddAdvert(addAdvert);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//UpdateAdvert
router.route("/updateadvert").post(async (request, response) => {
  try {
    let updateAdvert = { ...request.body };
    console.log("get data from Dashboard: ", updateAdvert);
    let recordsets = await Db.UpdateAdvert(updateAdvert);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//spGetAllAdverts
router.route("/getalladverts").get(async (request, response) => {
  try {
    let recordsets = await Db.GetAllAdverts();
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//DeleteAdvert
router.route("/deleteasdvert").post(async (request, response) => {
  try {
    let deleteAdvert = { ...request.body };
    console.log("get data from Dashboard: ", deleteAdvert);
    let recordsets = await Db.DeleteAdvert(deleteAdvert);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

// Notifications

//AddNotification
router.route("/addnotification").post(async (request, response) => {
  try {
    let addnotification = { ...request.body };
    console.log("get data from Dashboard: ", addnotification);
    let recordsets = await Db.AddNotification(addnotification);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//UpdateNotification
router.route("/updatenotification").post(async (request, response) => {
  try {
    let UpdateNotification = { ...request.body };
    console.log("get data from Dashboard: ", UpdateNotification);
    let recordsets = await Db.UpdateNotification(UpdateNotification);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//DeleteNotification
router.route("/deletenotification").post(async (request, response) => {
  try {
    let DeleteNotification = { ...request.body };
    console.log("get data from Dashboard: ", DeleteNotification);
    let recordsets = await Db.DeleteNotification(DeleteNotification);
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

//GetAllNotifications
router.route("/getallnotifications").get(async (request, response) => {
  try {
    let recordsets = await Db.GetAllNotifications();
    let resp = recordsets[0];
    console.log("DATA FROM DB : ", resp);
    return response.status(200).json({
      Message: [{ info: "successfully" }],
      Status: 0,
      Data: resp,
      error: false,
    });
  } catch (err) {
    const errorMessage = err.message || "An error occurred";
    return response.status(500).json({
      Message: errorMessage,
      Status: 1,
      Data: [],
      error: true,
    });
  }
});

module.exports = router;
