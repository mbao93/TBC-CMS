/**
 * @swagger
 * components:
 *   schemas:
 *     User:
 *       type: object
 *       properties:
 *         FirstName:
 *           type: string
 *           description: The first name of the user.
 *           example: "John"
 *         LastName:
 *           type: string
 *           description: The last name of the user.
 *           example: "Doe"
 *         Password:
 *           type: string
 *           description: The user's password.
 *           example: "hashedPassword"  # Replace with the actual hashed password
 *         Email:
 *           type: string
 *           description: The email address of the user.
 *           example: "john.doe@example.com"
 *         ProfilePhoto:
 *           type: string
 *           description: The URL of the user's profile photo.
 *           example: "https://example.com/profile.jpg"
 *         Phone:
 *           type: string
 *           description: The user's phone number.
 *           example: "+1234567890"
 *         DepartmentID:
 *           type: integer
 *           description: The ID of the user's department.
 *           example: 1
 *         officeLocation:
 *           type: string
 *           description: The office location of the user.
 *           example: "New York"
 *         StatusID:
 *           type: integer
 *           description: The status ID of the user.
 *           example: 1
 *         UserGroupId:
 *           type: integer
 *           description: The user group ID.
 *           example: 2
 *           readOnly: true  # Hide this field
 *         username:
 *           type: string
 *           readOnly: true  # Hide this field
 *         email:
 *           type: string
 *           readOnly: true  # Hide this field
 *
 * /adduser:
 *   post:
 *     summary: Register a new user.
 *     description: Register a new user in the system.
 *     tags:
 *       - User
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       '201':
 *         description: Successfully registered a new user.
 *       '409':
 *         description: User already exists. Please log in.
 *       '500':
 *         description: Internal server error.
 *     examples:
 *       success:
 *         value:
 *           FirstName: "John"
 *           LastName: "Doe"
 *           Password: "hashedPassword"  # Replace with the actual hashed password
 *           Email: "john.doe@example.com"
 *           ProfilePhoto: "https://example.com/profile.jpg"
 *           Phone: "+1234567890"
 *           DepartmentID: 1
 *           officeLocation: "New York"
 *           StatusID: 1
 *       error:
 *         value:
 *           message: "User already exists. Please log in."
 *       internalServerError:
 *         value:
 *           message: "Internal server error."
 */
