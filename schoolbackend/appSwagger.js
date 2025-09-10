// // appSwagger.js
// const swaggerJsdoc = require("swagger-jsdoc");
// // const path = require("path");
// const swaggerOptions = {
//  definition: {
//  openapi: "3.0.0",
//  info: {
//  title: "SCHOOL APP API Documentation",
//  version: "1.0.0",
//  description: "Welcome to the SCHOOL APP API!\n\nThis interactive documentation provides a comprehensive overview of all endpoints"
//  },
//  servers: [
//  {
//  url: "https://school-management-system-eb-backend.vercel.app",
//  description: "Production server"
//  },
//  {
//  url: "http://localhost:3004",
//  description: "Development server"
//  },
//  ],
//  },
//  // CRITICAL: Reference actual route files, not separate documentation files
//  apis: [
//  "./routes/user.js",
//  "./routes/studentpromotion.js",
//  "./routes/students.js",
//  "./routes/attendance.js",
//  "./routes/fee.js",
//     "./routes/quiz.js",
//     "./routes/event.js",
//     "./routes/homework.js",
//     "./routes/marks.js",
//     "./routes/section.js",
//     "./routes/class.js",
//     "./routes/subject.js",
//     "./routes/teacher.js",
//     "./routes/datesheet.js",
//  ],
// };
// const swaggerSpec = swaggerJsdoc(swaggerOptions);
// module.exports = swaggerSpec;

const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

// Swagger configuration
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "School Management System API Documentation",
      version: "1.0.0",
      description: `
Welcome to the **School Management System API** 🚀  

This interactive documentation provides details about all available endpoints (Users, Classes, Sections, Students, Attendance, Events, Homework, Marks, DateSheets, Promotions, Quizzes, and Fees).  
Use the **Try it out** button to test endpoints directly from this page.  

⚠️ Make sure to include a valid JWT Bearer token for protected routes.
      `,
      contact: {
        name: "API Support",
        email: "support@schoolapp.com",
      },
    },
    servers: [
      {
        url: "https://eb-project-backend-kappa.vercel.app",
        description: "Production server",
      },
      {
        url: "http://localhost:3003",
        description: "Local development server",
      },
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          bearerFormat: "JWT",
        },
      },
    },
    security: [
      {
        bearerAuth: [],
      },
    ],
  },

  // Scan route files for Swagger annotations
  apis: [
    "./routes/UserRoute.js",
    "./routes/ClassRoute.js",
    "./routes/SectionRoute.js",
    "./routes/SubjectRoute.js",
    "./routes/StudentRoute.js",
    "./routes/AttendanceRoute.js",
    "./routes/EventRoute.js",
    "./routes/HomeworkRoute.js",
    "./routes/MarksRoute.js",
    "./routes/DateSheetRoute.js",
    "./routes/StudentPromotionRoute.js",
    "./routes/QuizRoute.js",
    "./routes/FeeRoute.js",
  ],
};

// Generate Swagger specification
const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Function to serve Swagger docs in Express
function swaggerDocs(app, port) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`📄 Swagger docs available at: http://localhost:${port}/api-docs`);
}

module.exports = swaggerDocs;
