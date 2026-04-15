/**
 * @swagger
 * components:
 *   schemas:
 *     RoleAssignment:
 *       type: object
 *       properties:
 *         userId:
 *           type: integer
 *           description: The ID of the user.
 *         roleId:
 *           type: integer
 *           description: The ID of the role to assign.
 *       required:
 *         - userId
 *         - roleId
 *
 *     Role:
 *       type: object
 *       properties:
 *         roleName:
 *           type: string
 *           description: The name of the role.
 *       required:
 *         - roleName
 *
 *     RoleDeletion:
 *       type: object
 *       properties:
 *         roleId:
 *           type: integer
 *           description: The ID of the role to delete.
 *       required:
 *         - roleId
 *
 *     UserGroupDeletion:
 *       type: object
 *       properties:
 *         groupId:
 *           type: integer
 *           description: The ID of the user group to delete.
 *       required:
 *         - groupId
 *
 *     UserGroup:
 *       type: object
 *       properties:
 *         groupName:
 *           type: string
 *           description: The name of the user group.
 *       required:
 *         - groupName
 *
 *     User:
 *       type: object
 *       properties:
 *         username:
 *           type: string
 *           description: The username of the user.
 *         email:
 *           type: string
 *           description: The email address of the user.
 *       required:
 *         - username
 *         - email
 *
 *     UserAssignment:
 *       type: object
 *       properties:
 *         userId:
 *           type: integer
 *           description: The ID of the user.
 *         groupId:
 *           type: integer
 *           description: The ID of the user group.
 *       required:
 *         - userId
 *         - groupId
 *
 *   responses:
 *     UnauthorizedError:
 *       description: Access token is missing or invalid.
 *     ForbiddenError:
 *       description: User does not have permission.
 *     NotFoundError:
 *       description: Resource not found.
 *     InternalServerError:
 *       description: Internal server error.
 *
 *   securitySchemes:
 *     BearerAuth:
 *       type: http
 *       scheme: bearer
 *       bearerFormat: JWT
 *
 * /getallgrouproles:
 *   get:
 *     summary: Get all group roles.
 *     description: |
 *       Get a list of all group roles.
 *     tags:
 *       - Group  
 *     responses:
 *       '200':
 *         description: Successful response with group roles.
 *       '500':
 *         description: Internal server error.
 */

/**
* @swagger
* /addrole:
*   post:
*     summary: Add a new role.
*     description: |
*       Add a new role to the database.
*     tags:
*       - Roles            
*     requestBody:
*       required: true
*       description: JSON object containing role details.
*       content:
*         application/json:
*           schema:
*             $ref: '#/components/schemas/Role' # Reference to the Role schema
*     responses:
*       '200':
*         description: Successful response with role.
*       '500':
*         description: Internal server error.
*/




/**
 * @swagger
 * /assignrole:
 *   post:
 *     summary: Assign a new role to a user.
 *     description: |
 *       Assign a new role to a user in the system.
 *     tags:
 *      - Roles  
 *     requestBody:
 *       required: true
 *       description: JSON object containing role assignment details.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RoleAssignment' # Reference to the RoleAssignment schema
 *     responses:
 *       '200':
 *         description: Successfully assigned a new role to the user.
 *       '500':
 *         description: Internal server error.
 */

/**
* @swagger
* /deleteRole:
*   post:
*     summary: Delete a role.
*     description: |
*       Delete a role from the database.
*     tags:
*       - Roles  
*     requestBody:
*       required: true
*       description: JSON object containing role deletion details.
*       content:
*         application/json:
*           schema:
*             $ref: '#/components/schemas/RoleDeletion' # Reference to the RoleDeletion schema
*     responses:
*       '200':
*         description: Successful delete a role from the database.
*       '500':
*         description: Internal server error.
*/


/**
* @swagger
* /getallgroups:
*   get:
*     summary: Get all groups.
*     description: |
*       Get a list of all groups in the database.
*     tags:
*       - Group 
*     responses:
*       '200':
*         description: Successful response with all groups.
*       '500':
*         description: Internal server error.
*/


/**
* @swagger
* /deleteusergroup:
*   post:
*     summary: Delete a user group.
*     description: |
*       Delete a user group from the database.
*     tags:
*       - Group
*     requestBody:
*       required: true
*       description: JSON object containing user group deletion details.
*       content:
*         application/json:
*           schema:
*             $ref: '#/components/schemas/UserGroupDeletion' # Reference to the UserGroupDeletion schema
*     responses:
*       '200':
*         description: Successful delete of the user group.
*       '500':
*         description: Internal server error.
*/


/**
* @swagger
* /addusergroup:
*   post:
*     summary: Add a user group.
*     description: |
*       Add a new user group to the database.
*     tags:
*       - Group
*     requestBody:
*       required: true
*       description: JSON object containing user group details.
*       content:
*         application/json:
*           schema:
*             $ref: '#/components/schemas/addusergroup' # Reference to the addusergroup schema
*     responses:
*       '200':
*         description: Successful addition of the user group.
*       '500':
*         description: Internal server error.
*/


/**
 * @swagger
 * /assignusertogroup:
 *   post:
 *     summary: Assign a user to a group.
 *     description: |
 *       Assign a user to a group in the system.
 *     tags:
*       - User
 *     requestBody:
 *       required: true
 *       description: JSON object containing user assignment details.
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/assignusertogroup' # Reference to the assignusertogroup schema
 *     responses:
 *       '200':
 *         description: Successfully assigned a user to the group.
 *       '500':
 *         description: Internal server error.
 */



/**
 * @swagger
 * /getusername:
 *   post:
 *     summary: Get user by username.
 *     description: |
 *       Get user by using their username, e.g., "john.yahya".
*     tags:
*       - User
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               Username:
 *                 type: string
 *     responses:
 *       '200':
 *         description: Successfully retrieved user by username.
 *       '500':
 *         description: Internal server error.
 */


/**
* @swagger
* /orders:
*   post:
*     summary: Get user orders by ID.
*     description: |
*       Get user orders using their ID, e.g., "12345".
*     tags:
*       - Order
*     responses:
*       '200':
*         description: Successfully retrieved user orders.
*       '500':
*         description: Internal server error.
*/

// Define the RoleAssignment schema in your Swagger specification:
/**
 * @swagger
 * components:
 *   schemas:
 *     RoleAssignment:
 *       type: object
 *       properties:
 *         userId:
 *           type: integer
 *           description: The ID of the user.
 *         roleId:
 *           type: integer
 *           description: The ID of the role to assign.
 *       required:
 *         - userId
 *         - roleId
 */
// More Swagger definitions and comments for other paths and components
