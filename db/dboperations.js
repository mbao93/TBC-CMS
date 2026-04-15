"use strict";

const config = require("../config/dbconfig");
const sql = require("mssql");
const { Content, department, Package } = require("../models");
require("dotenv").config();

//Base Uri
// ADD BASEURL
async function AddBaseUri(BaseUri) {
  try {
    let pool = await sql.connect(config);
    let addBaseUri = await pool
      .request()
      .input("Title", sql.NVarChar(50), BaseUri.Title)
      .input("BaseURI", sql.NVarChar(100), BaseUri.BaseURI)
      .input("Description", sql.Text, BaseUri.Description)
      .execute("spAddBaseURI");
    return addBaseUri.recordsets;
  } catch (err) {
    console.error("Error add Uri:", err);
    throw err;
  }
}

//Get All BaseURI
async function GetAllUri() {
  try {
    let pool = await sql.connect(config);
    let getAllUri = await pool.request().execute("spGetAllBAseURI");
    return getAllUri.recordsets;
  } catch (err) {
    console.error("Error Get All Uri:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spDeleteBaseURI
async function DeleteUri(BaseUri) {
  try {
    let pool = await sql.connect(config);
    let deleteUri = await pool
      .request()
      .input("BaseURIID", sql.Int, BaseUri.BaseURIID)
      .execute("spDeleteBaseURI");
    return deleteUri.recordsets;
  } catch (err) {
    console.error("Error adding delete Uri:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spUpdateBaseURI
async function UpdateUri(BaseUri) {
  try {
    let pool = await sql.connect(config);
    let updateTag = await pool
      .request()
      .input("BaseURIID", sql.Int, BaseUri.BaseURIID)
      .input("Title", sql.NVarChar(50), BaseUri.Title)
      .input("BaseURI", sql.NVarChar(100), BaseUri.BaseURI)
      .input("Description", sql.Text, BaseUri.Description)
      .execute("spUpdateBaseURI");
    return updateTag.recordsets;
  } catch (err) {
    console.error("Error updating tag:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//Tag Procedures
// add tags
async function AddTag(product) {
  try {
    let pool = await sql.connect(config);
    let addTag = await pool
      .request()
      .input("TagName", sql.NVarChar(50), tag.TagName)
      .input("Frequency", sql.Int, tag.Frequency)
      .input("Description", sql.Text, product.Description)
      .execute("spAddTag");
    return addTag.recordsets;
  } catch (err) {
    console.error("Error adding new tag:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Delete Tags
async function DeleteTag(tag) {
  try {
    let pool = await sql.connect(config);
    let deleteTag = await pool
      .request()
      .input("TagID", sql.Int, tag.TagID)
      .execute("spDeleteTag");
    return deleteTag.recordsets;
  } catch (err) {
    console.error("Error adding delete tag:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// get all tags
async function GetAllTags() {
  try {
    let pool = await sql.connect(config);
    let getAllTags = await pool.request().execute("spGetAllTags");
    return getAllTags.recordsets;
  } catch (err) {
    console.error("Error getting all tags:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Update Tag
async function UpdateTag(tag) {
  try {
    let pool = await sql.connect(config);
    let updateTag = await pool
      .request()
      .input("TagID", sql.Int, tag.TagID)
      .input("TagName", sql.NVarChar(50), tag.TagName)
      .input("Frequency", sql.NVarChar(50), tag.Frequency)
      .input("Description", sql.Text, tag.Description)
      .execute("spUpdateTag");
    return updateTag.recordsets;
  } catch (err) {
    console.error("Error updating tag:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//Product Procedures
//Add Product
async function AddProduct(product) {
  try {
    let pool = await sql.connect(config);
    let addProduct = await pool
      .request()
      .input("ProductName", sql.NVarChar(50), product.ProductName)
      .input("ProductType", sql.NVarChar(50), product.ProductType)
      .input("Description", sql.Text, product.Description)
      .execute("spAddProduct");
    return addProduct.recordsets;
  } catch (err) {
    console.error("Error adding new product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//Delete Product
async function DeleteProduct(product) {
  try {
    let pool = await sql.connect(config);
    let deleteProduct = await pool
      .request()
      .input("ProductID", sql.Int, product.ProductID)
      .execute("spDeleteProduct");
    return deleteProduct.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Get ALl Products
async function GetAllProducts() {
  try {
    let pool = await sql.connect(config);
    let getAllProducts = await pool.request().execute("spGetAllProducts");
    return getAllProducts.recordsets;
  } catch (err) {
    console.error("Error getting all Products:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spUpdateProduct
async function UpdateProduct(product) {
  try {
    let pool = await sql.connect(config);
    let updateProduct = await pool
      .request()
      .input("ProductID", sql.Int, product.ProductID)
      .input("ProductName", sql.VarChar(50), product.PackageName)
      .input("ProductType", sql.VarChar(50), product.ProductType)
      .input("Description", sql.Text, product.Description)
      .execute("spUpdateProduct");
    return updateProduct.recordsets;
  } catch (err) {
    console.error("Error updateProduct:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Department Procedure
// Add a new department
async function AddDepartment(department) {
  try {
    let pool = await sql.connect(config);
    let addDepartment = await pool
      .request()
      .input("DepartmentName", sql.NVarChar(50), department.DepartmentName)
      .input("Description", sql.Text, department.Description)
      .execute("spAddDepartment");
    return addDepartment.recordsets;
  } catch (err) {
    console.error("Error adding new department:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// delete Department
async function DeleteDepartment(department) {
  try {
    let pool = await sql.connect(config);
    let deleteDepartment = await pool
      .request()
      .input("DepartmentID", sql.Int, department.DepartmentID)
      .execute("spDeleteDepartment");
    return deleteDepartment.recordsets;
  } catch (err) {
    console.error("Error adding delete Department:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Content Procedures
// Funcrtion to add content
async function AddContent(Content) {
  try {
    let pool = await sql.connect(config);
    let addContent = await pool
      .request()
      .input("ProductID", sql.Int, Content.ProductID)
      .input("CategoryID", sql.Int, Content.CategoryID)
      .input("Title", sql.VarChar(100), Content.Title)
      .input("Description", sql.Text, Content.Description)
      .input("StreamName", sql.VarChar(255), Content.StreamName)
      .input("FontCoverUriID", sql.Int, Content.FontCoverUriID)
      .input("BackCoverPath", sql.VarChar(255), Content.BackCoverPath)
      .input("Poster", sql.VarChar(100), Content.Poster)
      .input("ContentBody", sql.Text, Content.ContentBody)
      // .input('ReleaseDate', sql.DateTime, Content.ReleaseDate)
      .input("PostingLocation", sql.VarChar(100), Content.PostingLocation)
      .input("StatusID", sql.Int, Content.StatusID)
      .input("StartDate", sql.DateTime, Content.StartDate)
      .input("EndDate", sql.DateTime, Content.EndDate)
      .input("Author", sql.VarChar(100), Content.Author)
      .input("TagID", sql.VarChar(250), Content.TagID)
      .input("IsTrashed", sql.Bit, Content.IsTrashed)
      .input("Views", sql.Int, Content.Views)
      .input("IsTrending", sql.Bit, Content.IsTrending)
      .input("TrailerUrl", sql.VarChar(255), Content.TrailerUrl)
      .input("IsPublish", sql.Bit, Content.IsPublish)
      .input("UriID", sql.Int, Content.UriID)
      .input("FontCoverRef", sql.VarChar(100), Content.FontCoverRef)
      .execute("spAddContent");
    return addContent.recordsets;
  } catch (error) {
    console.error("Error adding delete Content:", err);
    console.log("error from db :", error);
    throw error;
  }
}

// delete content
async function DeleteContent(Content) {
  try {
    let pool = await sql.connect(config);
    let deleteContent = await pool
      .request()
      .input("ContentID", sql.Int, Content.ContentID)
      .execute("spDeleteContent");
    return deleteContent.recordsets;
  } catch (err) {
    console.error("Error adding delete Content:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Get all Package based on Content ID
async function GetPackageByContentID(Content) {
  try {
    let pool = await sql.connect(config);
    let getContentPackage = await pool
      .request()
      .input("ContentID", sql.Int, Content.ContentID)
      .execute("spGetContentInPackagesWithContentID");
    return getContentPackage.recordsets;
  } catch (err) {
    console.error("Error adding delete Content:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Add Content uding ID
async function GetContentByID(Content) {
  try {
    let pool = await sql.connect(config);
    let addContentByID = await pool
      .request()
      .input("ContentID", sql.Int, Content.ContentID)
      .execute("spGetContentUsingID");
    return addContentByID.recordsets;
  } catch (err) {
    console.error("Error adding delete Content:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Get all contents
async function GetAllContents() {
  try {
    let pool = await sql.connect(config);
    let getAllContents = await pool.request().execute("spGetAllContents");
    return getAllContents.recordsets;
  } catch (err) {
    console.error("Error getting all categories:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Update Content
async function UpdateContent(Content) {
  try {
    let pool = await sql.connect(config);
    let updateContent = await pool
      .request()
      .input("ContentID", sql.Int, Content.ContentID)
      .input("ProductID", sql.Int, Content.ProductID)
      .input("CategoryID", sql.Int, Content.CategoryID)
      .input("Title", sql.VarChar(100), Content.Title)
      .input("Description", sql.Text, Content.Description)
      .input("StreamName", sql.VarChar(255), Content.StreamName)
      .input("FontCoverUriID", sql.Int, Content.FontCoverUriID)
      .input("BackCoverPath", sql.VarChar(255), Content.BackCoverPath)
      .input("Poster", sql.VarChar(100), Content.Poster)
      .input("ContentBody", sql.Text, Content.ContentBody)
      // .input('ReleaseDate', sql.DateTime, Content.ReleaseDate)
      .input("PostingLocation", sql.VarChar(100), Content.PostingLocation)
      .input("StatusID", sql.Int, Content.StatusID)
      .input("StartDate", sql.DateTime, Content.StartDate)
      .input("EndDate", sql.DateTime, Content.EndDate)
      .input("Author", sql.VarChar(100), Content.Author)
      .input("TagID", sql.VarChar(250), Content.TagID)
      .input("IsTrashed", sql.Bit, Content.IsTrashed)
      .input("Views", sql.Int, Content.Views)
      .input("IsTrending", sql.Bit, Content.IsTrending)
      .input("TrailerUrl", sql.VarChar(255), Content.TrailerUrl)
      .input("IsPublish", sql.Bit, Content.IsPublish)
      .input("UriID", sql.Int, Content.UriID)
      .input("FontCoverRef", sql.VarChar(100), Content.FontCoverRef)
      .execute("spUpdateContent");
    //{ ContentID: 149, IsTrending: false, IsTrashed: true }
    return updateContent.recordsets;
  } catch (err) {
    console.error("Error updating content:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//Category Procedures
//function to add new categories
async function AddCategory(Category) {
  try {
    let pool = await sql.connect(config);
    let Addcategory = await pool
      .request()
      .input("CategoryName", sql.NVarChar, Category.CategoryName)
      .input("Description", sql.NVarChar, Category.Description)
      .execute("spAddCategory");
    return Addcategory.recordsets;
  } catch (err) {
    console.error("Error adding new category:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Delete Category
async function DeleteCategory(Category) {
  try {
    let pool = await sql.connect(config);
    let deleteCategory = await pool
      .request()
      .input("CategoryID", sql.Int, Category.CategoryID)
      .execute("spDeleteCategory");
    return deleteCategory.recordsets;
  } catch (err) {
    console.error("Error adding delete category:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Get all Categories
async function GetAllCategories() {
  try {
    let pool = await sql.connect(config);
    let getAllCategories = await pool.request().execute("spGetAllCategories");
    return getAllCategories.recordsets;
  } catch (err) {
    console.error("Error getting all categories:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// STatus
async function GetAllStatus() {
  try {
    let pool = await sql.connect(config);
    let getAllStatus = await pool.request().execute("spGetAllStatus");
    return getAllStatus.recordsets;
  } catch (err) {
    console.error("Error getting all categories:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}
// Update Category
async function UpdateCategory(Category) {
  try {
    let pool = await sql.connect(config);
    let updateCategory = await pool
      .request()
      .input("CategoryID", sql.Int, Category.CategoryID)
      .input("CategoryName", sql.NVarChar(50), Category.CategoryName)
      .input("Description", sql.Text, Category.Description)
      .execute("spUpdateCategory");
    return updateCategory.recordsets;
  } catch (err) {
    console.error("Error updating category:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// GROUPS PROCEDURES
// Function to add a user group
async function addUserGroup(userGroup) {
  try {
    let pool = await sql.connect(config);
    let addUserGroup = await pool
      .request()
      .input("GroupName", sql.NVarChar, userGroup.GroupName) // Use data from the request body
      .input("Description", sql.NVarChar, userGroup.Description) // Use data from the request body
      .execute("spAddUserGroup");
    return addUserGroup.recordsets;
  } catch (err) {
    console.error("Error adding user group:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

async function getAllGroups() {
  try {
    let pool = await sql.connect(config);
    let products = await pool
      .request()
      .query("EXEC [dbo].[spGetAllUserGroups]");
    return products.recordsets;
  } catch (error) {
    console.error("Error getting all groups:", error);
    throw error; // Rethrow the error to be handled by the caller
  }
}

// Function to delete a user group by ID
async function deleteUserGroup(UserGroupId) {
  try {
    let pool = await sql.connect(config);
    let product = await pool
      .request()
      .input("input_parameter", sql.Int, UserGroupId)
      .query("EXEC [dbo].[spDeleteUserGroup] @GroupID = @input_parameter");
    return product.recordsets;
  } catch (error) {
    console.error("Error deleting user group:", error);
    throw error;
  }
}

// ROLES PROCEDURES

async function GetAllGroupRoles() {
  try {
    let pool = await sql.connect(config);
    let products = await pool
      .request()
      .query("EXEC [dbo].[spGetAllGroupRoles]");
    return products.recordsets;
  } catch (error) {
    console.error("Error getting all group roles:", error);
    throw error;
  }
}

async function AddRole(Role) {
  try {
    let pool = await sql.connect(config);
    let insertrole = await pool
      .request()
      .input("RoleName", sql.NVarChar, Role.RoleName)
      .input("Description", sql.NVarChar, Role.Description)
      .execute("spAddRole");
    return insertrole.recordsets;
  } catch (err) {
    console.error("Error adding role:", err);
    throw err;
  }
}

async function AssignRole(Role) {
  try {
    let pool = await sql.connect(config);
    let assignrole = await pool
      .request()
      .input("RoleID", sql.Int, Role.RoleID)
      .input("GroupID", sql.Int, Role.GroupID)
      .execute("spAssignRoleToGroup");
    return assignrole.recordsets;
  } catch (err) {
    console.error("Error assigning role:", err);
    throw err;
  }
}

async function DeleteRole(Role) {
  try {
    let pool = await sql.connect(config);
    let deleterole = await pool
      .request()
      .input("RoleID", sql.NVarChar, Role.RoleID)
      .execute("spDeleteRole");
    return deleterole.recordsets;
  } catch (err) {
    console.error("Error deleting role:", err);
    throw err;
  }
}

// USER OPERATIONS
// add new user
async function UserInsert(User) {
  try {
    let pool = await sql.connect(config);
    let userInsert = await pool
      .request()
      .input("FirstName", sql.NVarChar, User.FirstName)
      .input("LastName", sql.NVarChar, User.LastName)
      .input("Password", sql.NVarChar, User.Password)
      .input("Email", sql.NVarChar, User.Email)
      .input("ProfilePhoto", sql.NVarChar, User.ProfilePhoto)
      .input("Phone", sql.NVarChar, User.Phone)
      .input("DepartmentID", sql.Int, User.DepartmentID)
      .input("OfficeLocation", sql.NVarChar, User.OfficeLocation)
      .input("StatusID", sql.Int, User.StatusID)
      .input("CreatedBy", sql.Int, User.CreatedBy)
      .execute("spUser_Insert");
    return userInsert.recordsets;
  } catch (err) {
    console.error("Error inserting user:", err);
    throw err;
  }
}

// assignuserToGroup
async function AssignUserToGroup(User) {
  try {
    let pool = await sql.connect(config);
    let assignuserToGroup = await pool
      .request()
      .input("UserId", sql.NVarChar, User.UserID)
      .input("GroupID", sql.NVarChar, User.UserGroupId)
      .execute("spAssignUserToGroup");
    return assignuserToGroup.recordsets;
  } catch (error) {
    console.error("Error assigning user to group:", error);
    throw error;
  }
}
// Get user By User Name
async function GetUserByUserName(User) {
  try {
    let pool = await sql.connect(config);
    let getUserByUserName = await pool
      .request()
      .input("UserName", sql.NVarChar, User.UserName)
      .execute("spGetUserByUserName");
    return getUserByUserName.recordsets;
  } catch (error) {
    console.error("Error getting user by username:", error);
    throw error;
  }
}

// Get user by Email (for login when user registers with email)
async function GetUserByEmail(User) {
  try {
    let pool = await sql.connect(config);
    const result = await pool
      .request()
      .input("Email", sql.NVarChar, User.Email)
      .query("SELECT * FROM TBC.dbo.tblUser WHERE Email = @Email");
    return [result.recordset];
  } catch (error) {
    console.error("Error getting user by email:", error);
    throw error;
  }
}

// Getall users
async function Getallusers() {
  try {
    let pool = await sql.connect(config);
    let getAllUsers = await pool.request().execute("spGetAllUsers");
    return getAllUsers.recordsets;
  } catch (err) {
    console.error("Error getting all Products:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Get User Status
async function GetAllUserStatus() {
  try {
    let pool = await sql.connect(config);
    let GetAllUserStatus = await pool.request().execute("spGetAllUserStatus");
    return GetAllUserStatus.recordsets;
  } catch (err) {
    console.error("Error getting all Products:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// spAddUserStatus
async function AddUserStatus(Status) {
  try {
    let pool = await sql.connect(config);
    let addUserStatus = await pool
      .request()
      .input("StatusName", sql.NVarChar, Status.StatusName)
      .input("Description", sql.Text, Status.Description)
      .execute("spAddUserStatus");
    return addUserStatus.recordsets;
  } catch (error) {
    console.error("Error getting user by username:", error);
    throw error;
  }
}

//spUpdateUserStatus
async function UpdateUserStatus(Status) {
  try {
    let pool = await sql.connect(config);
    let updateUserStatus = await pool
      .request()
      .input("StatusID", sql.Int, Status.StatusID)
      .input("StatusName", sql.NVarChar, Status.StatusName)
      .input("Description", sql.Text, Status.Description)
      .execute("spUpdateUserStatus");
    return updateUserStatus.recordsets;
  } catch (error) {
    console.error("Error getting user by username:", error);
    throw error;
  }
}

//spDeleteUserStatus
async function DeleteUserStatus(Status) {
  try {
    let pool = await sql.connect(config);
    let deleteUserStatus = await pool
      .request()
      .input("StatusID", sql.Int, Status.StatusID)
      .execute("spDeleteUserStatus");
    return deleteUserStatus.recordsets;
  } catch (error) {
    console.error("Error getting user by username:", error);
    throw error;
  }
}

//Packages
//Add Package
async function AddPackage(Package) {
  try {
    let pool = await sql.connect(config);
    let addPackage = await pool
      .request()
      .input("PackageName", sql.NVarChar(50), Package.PackageName)
      .input("PackagePrice", sql.Decimal(10, 2), Package.PackagePrice)
      .input("DurationInDays", sql.Int, Package.DurationInDays)
      .execute("spAddPackage");
    return addPackage.recordsets;
  } catch (err) {
    console.error("Error adding new product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spUpdatePackage
async function UpdatePackage(Package) {
  try {
    let pool = await sql.connect(config);
    let addPackage = await pool
      .request()
      .input("PackageID", sql.Int, Package.PackageID)
      .input("PackageName", sql.NVarChar(50), Package.PackageName)
      .input("PackagePrice", sql.Decimal(10, 2), Package.PackagePrice)
      .input("DurationInDays", sql.Int, Package.DurationInDays)
      .execute("spUpdatePackage");
    return addPackage.recordsets;
  } catch (err) {
    console.error("Error adding new product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//Delete Package
async function DeletePackage(Package) {
  try {
    let pool = await sql.connect(config);
    let deletePackage = await pool
      .request()
      .input("PackageID", sql.Int, Package.PackageID)
      .execute("spDeletePackage");
    return deletePackage.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//Delete Package
async function AssignContentToPackage(Package) {
  try {
    let pool = await sql.connect(config);
    let assignContentToPackage = await pool
      .request()
      .input("PackageID", sql.Int, Package.PackageID)
      .input("ContentID", sql.Int, Package.ContentID)
      .execute("spAssignContentToPackage");
    return assignContentToPackage.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spRemoveContentFromPackage
async function RemoveContentFromPackage(Package) {
  try {
    let pool = await sql.connect(config);
    let removeContentFromPackage = await pool
      .request()
      .input("PackageID", sql.Int, Package.PackageID)
      .input("ContentID", sql.Int, Package.ContentID)
      .execute("spRemoveContentFromPackage");
    return removeContentFromPackage.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Get ALl Packages
async function GetAllPackage() {
  try {
    let pool = await sql.connect(config);
    let getAllPackages = await pool.request().execute("spGetAllPackages");
    return getAllPackages.recordsets;
  } catch (err) {
    console.error("Error getting all Products:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spGetPackageContents
async function GetPackageContents(Package) {
  try {
    let pool = await sql.connect(config);
    let getPackageContents = await pool
      .request()
      .input("PackageID", sql.Int, Package.PackageID)
      .execute("spGetPackageContents");
    return getPackageContents.recordsets;
  } catch (err) {
    console.error("Error getting all Products:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// CUSTOMERS

// GetAllCustomers
async function GetAllCustomers() {
  try {
    let pool = await sql.connect(config);
    let GetAllCustomers = await pool.request().execute("spGetAllCustomers");
    return GetAllCustomers.recordsets;
  } catch (err) {
    console.error("Error getting all Products:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//GetNoOfRegisteredCustomerByDate
async function GetNoOfRegisteredCustomerByDate(Subscriptions) {
  try {
    let pool = await sql.connect(config);
    let getNoOfRegisteredCustomerByDate = await pool
      .request()
      .input("StartDate", sql.DateTime, Subscriptions.StartDate)
      .input("EndDate", sql.DateTime, Subscriptions.EndDate)
      .execute("spGetNoOfRegisteredCustomerByDate");
    return getNoOfRegisteredCustomerByDate.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// SUBSCRIPTIONSs

// getsubscriptioncountbydatetime
async function GetSubscriptionCountByDatetime(Subscriptions) {
  try {
    let pool = await sql.connect(config);
    let getSubscriptionCountByDatetime = await pool
      .request()
      .input("StartDate", sql.DateTime, Subscriptions.StartDate)
      .input("EndDate", sql.DateTime, Subscriptions.EndDate)
      .execute("spGetSubscriptionCountByDatetime");
    return getSubscriptionCountByDatetime.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// VIEWS
//spGetNoOfViewsPerContentByDatetime
async function GetNoOfViewsPerContentByDatetime(Views) {
  try {
    let pool = await sql.connect(config);
    let getNoOfViewsPerContentByDatetime = await pool
      .request()
      .input("ContentID", sql.Int, Views.ContentID)
      .input("StartDate", sql.DateTime, Views.StartDate)
      .input("EndDate", sql.DateTime, Views.EndDate)
      .execute("spGetNoOfViewsPerContentByDatetime");
    return getNoOfViewsPerContentByDatetime.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//GetNoOfViewsByDatetime
async function GetNoOfViewsByDatetime(Views) {
  try {
    let pool = await sql.connect(config);
    let getNoOfViewsByDatetime = await pool
      .request()
      .input("StartDate", sql.DateTime, Views.StartDate)
      .input("EndDate", sql.DateTime, Views.EndDate)
      .execute("spGetNoOfViewsByDatetime");
    return getNoOfViewsByDatetime.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spGetMostViewedContents
async function GetMostViewedContents(Views) {
  try {
    let pool = await sql.connect(config);
    let getMostViewedContents = await pool
      .request()
      .input("StartDate", sql.DateTime, Views.StartDate)
      .input("EndDate", sql.DateTime, Views.EndDate)
      .input("TopN", sql.Int, Views.TopN)
      .execute("spGetMostViewedContents");
    return getMostViewedContents.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spUpdateContentViews
async function UpdateContentViews(Views) {
  try {
    let pool = await sql.connect(config);
    let updateContentViews = await pool
      .request()
      .input("ContentID", sql.Int, Views.ContentID)
      .input("Views", sql.Int, Views.Views)
      .execute("spUpdateContentViews");
    return updateContentViews.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// SALES
//spGetSalesPerPackageByDate]
async function GetSalesPerPackageByDate(Sales) {
  try {
    let pool = await sql.connect(config);
    let salesPerPackage = await pool
      .request()
      .input("StartDate", sql.DateTime, Sales.StartDate)
      .input("EndDate", sql.DateTime, Sales.EndDate)
      .execute("spGetSalesPerPackageByDate");
    return salesPerPackage.recordsets;
  } catch (err) {
    console.error("Error adding delete Product:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//Total Sales So Far
async function GetSalesByDate(Sales) {
  try {
    let pool = await sql.connect(config);
    let getsalesbydate = await pool
      .request()
      .input("StartDate", sql.DateTime, Sales.StartDate)
      .input("EndDate", sql.DateTime, Sales.EndDate)
      .execute("spGetSalesByDate");
    return getsalesbydate.recordsets;
  } catch (err) {
    console.error("Error adding delete getsalesbydate:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//Subscriptions

// spGetSubscriptionsByDatetime
async function GetSubscriptionsByDatetime(Sales) {
  try {
    let pool = await sql.connect(config);
    let getSubscriptionsByDatetime = await pool
      .request()
      .input("StartDate", sql.DateTime, Sales.StartDate)
      .input("EndDate", sql.DateTime, Sales.EndDate)
      .execute("spGetSubscriptionsByDatetime");
    return getSubscriptionsByDatetime.recordsets;
  } catch (err) {
    console.error("Error adding delete get Subscriptions By Datetime:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spGetPaymentsByDatetime
async function GetPaymentsByDatetime(Sales) {
  try {
    let pool = await sql.connect(config);
    let getPaymentsByDatetime = await pool
      .request()
      .input("StartDate", sql.DateTime, Sales.StartDate)
      .input("EndDate", sql.DateTime, Sales.EndDate)
      .execute("spGetPaymentsByDatetime");
    return getPaymentsByDatetime.recordsets;
  } catch (err) {
    console.error("Error adding delete get Subscriptions By Datetime:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spSearchPayments
async function SearchPayments(Sales) {
  try {
    let pool = await sql.connect(config);
    let searchPayments = await pool
      .request()
      .input("SubscriptionID", sql.Int, Sales.SubscriptionID)
      .input(
        "PaymentTransactionID",
        sql.VarChar(50),
        Sales.PaymentTransactionID
      )
      .input("PayerMobile", sql.VarChar(50), Sales.PayerMobile)
      .input("ControlNumber", sql.VarChar(50), Sales.ControlNumber)
      .execute("spSearchPayments");
    return searchPayments.recordsets;
  } catch (err) {
    console.error("Error adding delete get Subscriptions By Datetime:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Customers
//spGetCustomerDetails
async function GetCustomerDetails(Customers) {
  try {
    let pool = await sql.connect(config);
    let getCustomerDetails = await pool
      .request()
      .input("Email", sql.VarChar(255), Customers.Email)
      .input("MobileNumber", sql.VarChar(50), Customers.MobileNumber)
      .execute("spGetCustomerDetails");
    return getCustomerDetails.recordsets;
  } catch (err) {
    console.error("Error adding delete get GetCustomerDetails:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spUpdateCustomerDetails
async function UpdateCustomerDetails(Customers) {
  try {
    let pool = await sql.connect(config);
    let updateCustomerDetails = await pool
      .request()
      .input("CustomerID", sql.Int, Customers.CustomerID)
      .input("FullName", sql.VarChar(50), Customers.FullName)
      .input("PhoneNumber", sql.VarChar(50), Customers.PhoneNumber)
      .input("AltNumber", sql.VarChar(50), Customers.AltNumber)
      .input("Gender", sql.VarChar(20), Customers.Gender)
      .input("Email", sql.VarChar(100), Customers.Email)
      .execute("spUpdateCustomerDetails");
    return updateCustomerDetails.recordsets;
  } catch (err) {
    console.error("Error Update Customer Details:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//Advertisements

//spAddAdvert
async function AddAdvert(Advertisement) {
  try {
    let pool = await sql.connect(config);
    let addAdvert = await pool
      .request()
      .input("AdvertTitle", sql.VarChar(255), Advertisement.AdvertTitle)
      .input("StartDate", sql.DateTime, Advertisement.StartDate)
      .input("EndDate", sql.DateTime, Advertisement.EndDate)
      .input("Advertiser", sql.VarChar(50), Advertisement.Advertiser)
      .input("DurationInSeconds", sql.Int, Advertisement.DurationInSeconds)
      .input("FilePath", sql.VarChar(255), Advertisement.FilePath)
      .input("TargetAudience", sql.VarChar(255), Advertisement.TargetAudience)
      .input("AdvertType", sql.VarChar(50), Advertisement.AdvertType)
      .input("Priority", sql.Int, Advertisement.Priority)
      .input("ClickThroughURL", sql.VarChar(255), Advertisement.ClickThroughURL)
      .execute("spAddAdvert");
    return addAdvert.recordsets;
  } catch (err) {
    console.error("Error add Advert:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spUpdateAdvert
async function UpdateAdvert(Advertisement) {
  try {
    let pool = await sql.connect(config);
    let updateAdvert = await pool
      .request()
      .input("AdvertTitle", sql.VarChar(255), Advertisement.AdvertTitle)
      .input("StartDate", sql.DateTime, Advertisement.StartDate)
      .input("EndDate", sql.DateTime, Advertisement.EndDate)
      .input("Advertiser", sql.VarChar(50), Advertisement.Advertiser)
      .input("DurationInSeconds", sql.Int, Advertisement.DurationInSeconds)
      .input("FilePath", sql.VarChar(255), Advertisement.FilePath)
      .input("TargetAudience", sql.VarChar(255), Advertisement.TargetAudience)
      .input("AdvertType", sql.VarChar(50), Advertisement.AdvertType)
      .input("Priority", sql.Int, Advertisement.Priority)
      .input("ClickThroughURL", sql.VarChar(255), Advertisement.ClickThroughURL)
      .execute("spUpdateAdvert");
    return updateAdvert.recordsets;
  } catch (err) {
    console.error("Error add Advert:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spGetAllAdverts
async function GetAllAdverts() {
  try {
    let pool = await sql.connect(config);
    let getAllAdverts = await pool.request().execute("spGetAllAdverts");
    return getAllAdverts.recordsets;
  } catch (err) {
    console.error("Error Get All Adverts:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spDeleteAdvert
async function DeleteAdvert(Advertisement) {
  try {
    let pool = await sql.connect(config);
    let deleteAdvert = await pool
      .request()
      .input("AdvertID", sql.Int, Advertisement.AdvertID)
      .execute("spDeleteAdvert");
    return deleteAdvert.recordsets;
  } catch (err) {
    console.error("Error add Advert:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

// Notifications
//spAddNotification
async function AddNotification(Notifications) {
  try {
    let pool = await sql.connect(config);
    let addNotification = await pool
      .request()
      .input("PackageID", sql.Int, Notifications.PackageID)
      .input(
        "NotificationTitle",
        sql.VarChar(255),
        Notifications.NotificationTitle
      )
      .input("NotificationBody", sql.NVarChar, Notifications.NotificationBody)
      .input("ScheduledTime", sql.DateTime, Notifications.ScheduledTime)
      .input("IsActive", sql.Bit, Notifications.IsActive)
      .execute("spAddNotification");
    return addNotification.recordsets;
  } catch (err) {
    console.error("Error add Advert:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spUpdateNotification
async function UpdateNotification(Notifications) {
  try {
    let pool = await sql.connect(config);
    let updateNotification = await pool
      .request()
      .input("NotificationID", sql.Int, Notifications.NotificationID)
      .input("PackageID", sql.Int, Notifications.PackageID)
      .input(
        "NotificationTitle",
        sql.VarChar(255),
        Notifications.NotificationTitle
      )
      .input("NotificationBody", sql.NVarChar, Notifications.NotificationBody)
      .input("ScheduledTime", sql.DateTime, Notifications.ScheduledTime)
      .input("IsActive", sql.Bit, Notifications.IsActive)
      .execute("spUpdateNotification");
    return updateNotification.recordsets;
  } catch (err) {
    console.error("Error add Advert:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spDeleteNotification
async function DeleteNotification(Notifications) {
  try {
    let pool = await sql.connect(config);
    let deleteNotification = await pool
      .request()
      .input("NotificationID", sql.BigInt, Notifications.NotificationID)
      .execute("spDeleteNotification");
    return deleteNotification.recordsets;
  } catch (err) {
    console.error("Error add Advert:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

//spGetAllNotifications
async function GetAllNotifications() {
  try {
    let pool = await sql.connect(config);
    let getAllNotifications = await pool
      .request()
      .execute("spGetAllNotifications");
    return getAllNotifications.recordsets;
  } catch (err) {
    console.error("Error add Advert:", err);
    throw err; // Rethrow the error to be handled by the caller
  }
}

module.exports = {
  //Notifications
  AddNotification: AddNotification,
  UpdateNotification: UpdateNotification,
  DeleteNotification: DeleteNotification,
  GetAllNotifications: GetAllNotifications,

  //Advertisments
  AddAdvert: AddAdvert,
  UpdateAdvert: UpdateAdvert,
  GetAllAdverts: GetAllAdverts,
  DeleteAdvert: DeleteAdvert,

  //Payments
  GetPaymentsByDatetime: GetPaymentsByDatetime,
  SearchPayments: SearchPayments,

  // Subscriptions
  GetSubscriptionsByDatetime: GetSubscriptionsByDatetime,

  // STatus
  DeleteUserStatus: DeleteUserStatus,
  AddUserStatus: AddUserStatus,
  UpdateUserStatus: UpdateUserStatus,
  GetAllUserStatus: GetAllUserStatus,

  //Sales
  GetSalesByDate: GetSalesByDate,
  GetSalesPerPackageByDate: GetSalesPerPackageByDate,

  // Views
  GetNoOfViewsByDatetime: GetNoOfViewsByDatetime,
  GetMostViewedContents: GetMostViewedContents,
  UpdateContentViews: UpdateContentViews,
  GetNoOfViewsPerContentByDatetime: GetNoOfViewsPerContentByDatetime,

  // Subscriptions
  GetSubscriptionCountByDatetime: GetSubscriptionCountByDatetime,

  //Customers
  GetAllCustomers: GetAllCustomers,
  GetNoOfRegisteredCustomerByDate: GetNoOfRegisteredCustomerByDate,
  GetCustomerDetails: GetCustomerDetails,
  UpdateCustomerDetails: UpdateCustomerDetails,

  //PACKAGES
  AddPackage: AddPackage,
  DeletePackage: DeletePackage,
  AssignContentToPackage: AssignContentToPackage,
  GetPackageContents: GetPackageContents,
  RemoveContentFromPackage: RemoveContentFromPackage,
  GetAllPackage: GetAllPackage,
  UpdatePackage: UpdatePackage,

  // CONTENTS
  GetContentByID: GetContentByID,
  AddContent: AddContent,
  DeleteContent: DeleteContent,
  GetAllContents: GetAllContents,
  UpdateContent: UpdateContent,
  GetPackageByContentID: GetPackageByContentID,

  // STATUS
  GetAllStatus: GetAllStatus,

  //GROUPS
  addUserGroup: addUserGroup,
  getAllGroups: getAllGroups,
  deleteUserGroup: deleteUserGroup,

  //ROLES
  GetAllGroupRoles: GetAllGroupRoles,
  AddRole: AddRole,
  AssignRole: AssignRole,
  DeleteRole: DeleteRole,

  //USERS
  UserInsert: UserInsert,
  AssignUserToGroup: AssignUserToGroup,
  GetUserByUserName: GetUserByUserName,
  GetUserByEmail: GetUserByEmail,
  Getallusers: Getallusers,

  // CATEGORIES
  AddCategory: AddCategory,
  DeleteCategory: DeleteCategory,
  GetAllCategories: GetAllCategories,
  UpdateCategory: UpdateCategory,

  //DEPARTMENTS
  AddDepartment: AddDepartment,
  DeleteDepartment: DeleteDepartment,

  //PRODUCTS
  AddProduct: AddProduct,
  DeleteProduct: DeleteProduct,
  GetAllProducts: GetAllProducts,
  UpdateProduct: UpdateProduct,

  //TAGS
  AddTag: AddTag,
  DeleteTag: DeleteTag,
  GetAllTags: GetAllTags,
  UpdateTag: UpdateTag,

  // Base URI
  AddBaseUri: AddBaseUri,
  GetAllUri: GetAllUri,
  DeleteUri: DeleteUri,
  UpdateUri: UpdateUri,
};
