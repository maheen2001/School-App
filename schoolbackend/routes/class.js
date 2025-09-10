/**
 * @swagger
 * components:
 *   schemas:
 *     Class:
 *       type: object
 *       required:
 *         - name
 *       properties:
 *         name:
 *           type: string
 *       example:
 *         name: "10th"
 */

/**
 * @swagger
 * tags:
 *   name: Class
 *   description: Class management APIs
 */

/**
 * @swagger
 * /api/v0/class/createClass:
 *   post:
 *     summary: Create a new class
 *     tags: [Class]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Class'
 *     responses:
 *       201:
 *         description: Class created successfully
 */

/**
 * @swagger
 * /api/v0/class/getAllClass:
 *   get:
 *     summary: Get all classes
 *     tags: [Class]
 *     responses:
 *       200:
 *         description: List of classes
 */

/**
 * @swagger
 * /api/v0/class/getSpecificClass/{id}:
 *   get:
 *     summary: Get a specific class by ID
 *     tags: [Class]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Class retrieved successfully
 */

/**
 * @swagger
 * /api/v0/class/updateClass/{id}:
 *   put:
 *     summary: Update a class by ID
 *     tags: [Class]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Class'
 *     responses:
 *       200:
 *         description: Class updated successfully
 */

/**
 * @swagger
 * /api/v0/class/deleteClass/{id}:
 *   delete:
 *     summary: Delete a class by ID
 *     tags: [Class]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Class deleted successfully
 */
