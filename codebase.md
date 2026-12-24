# .gitignore

```
node_modules
. env

```

# .prettierignore

```
node modules
env
```

# .prettierrc

```
{
  "semi": true,
  "trailingComma": "all",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "useTabs": true,
  "bracketSpacing": true,
  "arrowParens": "always",
  "endOfLine": "lf",
  "plugins": [
    "@trivago/prettier-plugin-sort-imports",
    "prettier-plugin-tailwindcss"
  ],
  "importOrder": [
    "^react$",
    "<THIRD_PARTY_MODULES>",
    "^@/(.*)$",
    "^[./]"
  ],
  "importOrderSeparation": true,
  "importOrderSortSpecifiers": true
}
```

# .vscode/extensions.json

```json
{
    "recommendations": [
        "esbenp.prettier-vscode"
    ]
}
```

# .vscode/settings.json

```json
{
    "postman.settings.dotenv-detection-notification-visibility": false
}
```

# Here is the final conclusion.txt

```txt
Here is the final conclusion of our chat, summarizing the cause and the best treatment for your specific situation:Conclusion: Managing Water and Cold-Induced ItchingYour skin itching is triggered by physical contact with water and cold items, which indicates a localized nerve and histamine response (likely Cold Urticaria or Aquagenic Pruritus). Because this is an internal physical reaction rather than basic dry skin, standard anti-itch lotions and creams will not provide effective relief.Management StrategiesAntihistamines: Oral antihistamines, such as cetirizine, loratadine, or fexofenadine, are often used to manage symptoms by addressing the histamine response.Prescription Options: For severe cases, a healthcare professional might consider a prescription antihistamine, such as hydroxyzine, to manage the symptoms.Skin Protection: Applying a thick, occlusive ointment, such as petroleum jelly (Vaseline), before water exposure can create a barrier, and using lukewarm water for short showers can reduce the trigger.Disclaimer: You should consult an allergist or dermatologist for a proper diagnosis (such as an ice-cube test) and a personalized, safe treatment plan.

```

# package.json

```json
{
  "name": "management",
  "version": "1.0.0",
  "type": "module",
  "main": "index.js",
  "scripts": {
    "dev": "nodemon src/index.js"
  },
  "dependencies": {
    "ai-digest": "^1.5.1",
    "bcrypt": "^6.0.0",
    "cookie-parser": "^1.4.7",
    "cord": "^1.0.1",
    "cors": "^2.8.6",
    "dependencies": "^0.0.1",
    "dotenv": "^16.6.1",
    "express": "^5.2.1",
    "express-validator": "^7.3.2",
    "jsonwebtoken": "^9.0.3",
    "mailgen": "^2.0.34",
    "mongoose": "^8.24.0",
    "node.js": "^0.0.1-security",
    "nodemailer": "^8.0.9"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}

```

# PRD.md

```md
# Product Requirements Document (PRD)

## Project Camp Backend

### 1. Product Overview

**Product Name:** Project Camp Backend  
**Version:** 1.0.0  
**Product Type:** Backend API for Project Management System

Project Camp Backend is a RESTful API service designed to support collaborative project management. The system enables teams to organize projects, manage tasks with subtasks, maintain project notes, and handle user authentication with role-based access control.

### 2. Target Users

- **Project Administrators:** Create and manage projects, assign roles, oversee all project activities
- **Project Admins:** Manage tasks and project content within assigned projects
- **Team Members:** View projects, update task completion status, access project information

### 3. Core Features

#### 3.1 User Authentication & Authorization

- **User Registration:** Account creation with email verification
- **User Login:** Secure authentication with JWT tokens
- **Password Management:** Change password, forgot/reset password functionality
- **Email Verification:** Account verification via email tokens
- **Token Management:** Access token refresh mechanism
- **Role-Based Access Control:** Three-tier permission system (Admin, Project Admin, Member)

#### 3.2 Project Management

- **Project Creation:** Create new projects with name and description
- **Project Listing:** View all projects user has access to with member count
- **Project Details:** Access individual project information
- **Project Updates:** Modify project information (Admin only)
- **Project Deletion:** Remove projects (Admin only)

#### 3.3 Team Member Management

- **Member Addition:** Invite users to projects via email
- **Member Listing:** View all project team members
- **Role Management:** Update member roles within projects (Admin only)
- **Member Removal:** Remove team members from projects (Admin only)

#### 3.4 Task Management

- **Task Creation:** Create tasks with title, description, and assignee
- **Task Listing:** View all tasks within a project
- **Task Details:** Access individual task information
- **Task Updates:** Modify task information and status
- **Task Deletion:** Remove tasks from projects
- **File Attachments:** Support for multiple file attachments on tasks
- **Task Assignment:** Assign tasks to specific team members
- **Status Tracking:** Three-state status system (Todo, In Progress, Done)

#### 3.5 Subtask Management

- **Subtask Creation:** Add subtasks to existing tasks
- **Subtask Updates:** Modify subtask details and completion status
- **Subtask Deletion:** Remove subtasks (Admin/Project Admin only)
- **Member Completion:** Allow members to mark subtasks as complete

#### 3.6 Project Notes

- **Note Creation:** Add notes to projects (Admin only)
- **Note Listing:** View all project notes
- **Note Details:** Access individual note content
- **Note Updates:** Modify existing notes (Admin only)
- **Note Deletion:** Remove notes (Admin only)

#### 3.7 System Health

- **Health Check:** API endpoint for system status monitoring

### 4. Technical Specifications

#### 4.1 API Endpoints Structure

**Authentication Routes** (`/api/v1/auth/`)

- `POST /register` - User registration
- `POST /login` - User authentication
- `POST /logout` - User logout (secured)
- `GET /current-user` - Get current user info (secured)
- `POST /change-password` - Change user password (secured)
- `POST /refresh-token` - Refresh access token
- `GET /verify-email/:verificationToken` - Email verification
- `POST /forgot-password` - Request password reset
- `POST /reset-password/:resetToken` - Reset forgotten password
- `POST /resend-email-verification` - Resend verification email (secured)

**Project Routes** (`/api/v1/projects/`)

- `GET /` - List user projects (secured)
- `POST /` - Create project (secured)
- `GET /:projectId` - Get project details (secured, role-based)
- `PUT /:projectId` - Update project (secured, Admin only)
- `DELETE /:projectId` - Delete project (secured, Admin only)
- `GET /:projectId/members` - List project members (secured)
- `POST /:projectId/members` - Add project member (secured, Admin only)
- `PUT /:projectId/members/:userId` - Update member role (secured, Admin only)
- `DELETE /:projectId/members/:userId` - Remove member (secured, Admin only)

**Task Routes** (`/api/v1/tasks/`)

- `GET /:projectId` - List project tasks (secured, role-based)
- `POST /:projectId` - Create task (secured, Admin/Project Admin)
- `GET /:projectId/t/:taskId` - Get task details (secured, role-based)
- `PUT /:projectId/t/:taskId` - Update task (secured, Admin/Project Admin)
- `DELETE /:projectId/t/:taskId` - Delete task (secured, Admin/Project Admin)
- `POST /:projectId/t/:taskId/subtasks` - Create subtask (secured, Admin/Project Admin)
- `PUT /:projectId/st/:subTaskId` - Update subtask (secured, role-based)
- `DELETE /:projectId/st/:subTaskId` - Delete subtask (secured, Admin/Project Admin)

**Note Routes** (`/api/v1/notes/`)

- `GET /:projectId` - List project notes (secured, role-based)
- `POST /:projectId` - Create note (secured, Admin only)
- `GET /:projectId/n/:noteId` - Get note details (secured, role-based)
- `PUT /:projectId/n/:noteId` - Update note (secured, Admin only)
- `DELETE /:projectId/n/:noteId` - Delete note (secured, Admin only)

**Health Check** (`/api/v1/healthcheck/`)

- `GET /` - System health status

#### 4.2 Permission Matrix

| Feature                    | Admin | Project Admin | Member |
| -------------------------- | ----- | ------------- | ------ |
| Create Project             | ✓     | ✗             | ✗      |
| Update/Delete Project      | ✓     | ✗             | ✗      |
| Manage Project Members     | ✓     | ✗             | ✗      |
| Create/Update/Delete Tasks | ✓     | ✓             | ✗      |
| View Tasks                 | ✓     | ✓             | ✓      |
| Update Subtask Status      | ✓     | ✓             | ✓      |
| Create/Delete Subtasks     | ✓     | ✓             | ✗      |
| Create/Update/Delete Notes | ✓     | ✗             | ✗      |
| View Notes                 | ✓     | ✓             | ✓      |

#### 4.3 Data Models

**User Roles:**

- `admin` - Full system access
- `project_admin` - Project-level administrative access
- `member` - Basic project member access

**Task Status:**

- `todo` - Task not started
- `in_progress` - Task currently being worked on
- `done` - Task completed

### 5. Security Features

- JWT-based authentication with refresh tokens
- Role-based authorization middleware
- Input validation on all endpoints
- Email verification for account security
- Secure password reset functionality
- File upload security with Multer middleware
- CORS configuration for cross-origin requests

### 6. File Management

- Support for multiple file attachments on tasks
- Files stored in public/images directory
- File metadata tracking (URL, MIME type, size)
- Secure file upload handling

### 7. Success Criteria

- Secure user authentication and authorization system
- Complete project lifecycle management
- Hierarchical task and subtask organization
- Role-based access control implementation
- File attachment capability for enhanced collaboration
- Email notification system for user verification and password reset
- Comprehensive API documentation through endpoint structure

```

# src/app.js

```js

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// ==============================
// Global Middlewares Configuration
// ==============================
app.use(express.json({ limit: "32kb" }));
app.use(express.urlencoded({ extended: true, limit: "32kb" }));
app.use(express.static("public"));
app.use(cookieParser());

//Cors Configuration
app.use(
    cors({
        origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    })
);

// ==============================
// Import Routes
// ==============================
import healthCheckRouter from "./routes/healthcheckuproutes.js";
import authRouter from "./routes/auth.route.js";

// ==============================
// Routes Declaration
// ==============================
app.use("/api/v1/healthcheck", healthCheckRouter);
app.use("/api/v1/auth", authRouter);

app.get("/", (req, res) => {
    res.send("welcome to basecamp");
});

// ==============================
// 🛑 GLOBAL ERROR HANDLING MIDDLEWARE
// ==============================
// Express recognizes this as an error handler because it has exactly 4 arguments (err, req, res, next)
app.use((err, req, res, next) => {
    // Check if the error is an instance of our custom ApiError class
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";
    
    // Log the error locally to your terminal console so you can debug easily
    console.error(`💥 [ERROR] ${req.method} ${req.url} - Status: ${statusCode} - Message: ${message}`);
    if (err.stack) {
        console.error(err.stack);
    }

    // Send a structured JSON response to Postman/Client
    return res.status(statusCode).json({
        success: false,
        statusCode: statusCode,
        message: message,
        errors: err.error || [] // Captures the error arrays array if provided
    });
});

export default app;
```

# src/controllers/auth.controller.js

```js
import { User } from "../models/usermodules.js";
import { ApiResponse } from "../utils/api-response.js";
import { ApiError } from "../utils/api - error.js";
import {
    emailVerificationMailgenContent,
    forgotPasswordEMailgenContent,
    sendEmail,
} from "../utils/mail.js";
import jwt from "jsonwebtoken";
import {asyncHandler} from "../utils/async.handler.js"



// ==========================
// Async Handler
// ==========================
// const asyncHandler = (requestHandler) => {
//     return (req, res, next) => {
//         Promise.resolve(
//             requestHandler(req, res, next)
//         ).catch((err) => next(err));
//     };
// };

// ==========================
// Generate Tokens
// ==========================
const generateAccessAndRefreshToken = async (userId) => {

    try {

        const user = await User.findById(userId);

        const accessToken = user.generateAccessToken();

        const refreshToken = user.generateRefreshToken();

        user.refreshToken = refreshToken;

        await user.save({
            validateBeforeSave: false
        });

        return {
            accessToken,
            refreshToken
        };

    } catch (error) {

        throw new ApiError(
            500,
            "Something went wrong while generating tokens"
        );
    }
};

// ==========================
// Register User
// ==========================
const registerUser = asyncHandler(async (req, res) => {

    const {
        email,
        username,
        password,
        role
    } = req.body;

    console.log("REQUEST DATA:", {
        email,
        username
    });

    // ==========================
    // Check Existing User
    // ==========================


    const existedEmail = await User.findOne({ email });

    const existedUsername = await User.findOne({ username });

    console.log("EMAIL MATCH:", existedEmail);

    console.log("USERNAME MATCH:", existedUsername);

    if (existedEmail) {
        throw new ApiError(409, "Email already exists");
    }

    if (existedUsername) {
        throw new ApiError(409, "Username already exists");
    }



    // ==========================
    // Create User
    // ==========================
    const user = await User.create({
        email,
        username,
        password,
        role,
        isEmailVerified: false
    });

    // ==========================
    // Generate Verification Token
    // ==========================
    const {
        unHashedToken,
        hashedToken,
        tokenExpiry
    } = user.generateTemporaryToken();

    user.emailVerificationToken = hashedToken;

    user.emailVerificationExpiry = tokenExpiry;

    await user.save({
        validateBeforeSave: false
    });

    // ==========================
    // Send Verification Email
    // ==========================
    await sendEmail({
        email: user.email,
        subject: "Please verify your email",
        mailgenContent: emailVerificationMailgenContent(
            user.username,
            `${req.protocol}://${req.get("host")}/api/v1/users/verify-email/${unHashedToken}`
        ),
    });

    // ==========================
    // Remove Sensitive Fields
    // ==========================
    const createdUser = await User.findById(user._id).select(
        "-password -refreshToken -emailVerificationToken -emailVerificationExpiry"
    );

    if (!createdUser) {

        throw new ApiError(
            500,
            "Something went wrong while creating user"
        );
    }

    // ==========================
    // Success Response
    // ==========================
    return res.status(201).json(

        new ApiResponse(
            201,
            {
                user: createdUser
            },
            "User registered successfully. Verification email sent."
        )
    );
});

const login = asyncHandler(async (req, res) => {
    const { email, password, username } = req.body;

    if (!email) {
        throw new ApiError(400, "email is required");
    }
    const user = await User.findOne({ email });
    if (!user) {
        throw new ApiError(400, "user not exist")
    }
    const isPasswordValid = await user.isPasswordCorrect(password);

    if (!isPasswordValid) {
        throw new ApiError(400, "invalid password")
    }

    const { accessToken, refreshToken } = await generateAccessAndRefreshToken(user._id)

    const loggedInUser = await User.findById(user._id).select(
        "-password -refreshToken -emailVerificationToken -emailVerificationExpiry",
    );

    const options = {
        httpOnly: true,
        secure: true
    }

    return res
        .status(200)
        .cookie("accessToken", accessToken, options)
        .cookie("refreshToken", refreshToken, options)
        .json(
            new ApiResponse(
                200,
                {
                    user: loggedInUser,
                    accessToken,
                    refreshToken
                },
                "User logged in successfully"
            )
        )
});

const logoutUser = asyncHandler(async (req, res) => {
    await User.findByIdAndUpdate(
        req.user._id,
        {
            $set: {
                refreshToken: ""
            }
        },
        {
            new: true
        }
    );
    const options = { //  Fixed
        httpOnly: true,
        secure: true
    }
    return res
        .status(200)
        .clearCookie("accessToken", options)
        .clearCookie("refreshToken", options)
        .json(
            new ApiResponse(200, {}, "User logged out")
        )
});

const getCurrentUser = asyncHandler(async (req, res) => {
    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                req.user,
                "Current user fetched successfully"
            )
        )
})

const verifyEmail = asyncHandler(async (req, res) => {
    const { verificationToken } = req.params

    if (!verificationToken) {

        throw new ApiError(400, "Email verification token is missing")
    }


    let hashedToken = usercrypto
        .createHash("sha256")
        .update(verificationToken)
        .digest("hex")

    const user = await User.findOne({
        emailVerificationToken: hashedToken,
        emailVerificationExpiry: { $gt: Date.now }
    })

    if (!user) {
        throw new ApiError(400, "Token is invaild or expired")
    }

    user.emailVerificationToken = undefined
    user.emailVerificationExpiry = undefined



    user.isEmailVerified = true
    await user.save({ validateBeforeSave: false })

    return res
        .status(200)
        .json(
            new ApiResponse(
                200, {
                isEmailVerified: true
            },
                "email is verified"
            )
        )
});
const resendEmailVerification = asyncHandler(async (req, res) => {
    await User.findById(req.user?._id)
    if (!user) {
        throw new ApiError(404, "user does not exists")
    }

    if (user.isEmailVerified) {
        throw new ApiError(409, "Email is already verified")

    }

    const {
        unHashedToken,
        hashedToken,
        tokenExpiry
    } = user.generateTemporaryToken();

    user.emailVerificationToken = hashedToken;

    user.emailVerificationExpiry = tokenExpiry;

    await user.save({
        validateBeforeSave: false
    });

    await sendEmail({
        email: user.email,
        subject: "Please verify your email",
        mailgenContent: emailVerificationMailgenContent(
            user.username,
            `${req.protocol}://${req.get("host")}/api/v1/users/verify-email/${unHashedToken}`
        )
    });

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                {},
                "Mail has been sent to your email id"
            )
        )
})
const refreshAccessToken = asyncHandler(async (req, res) => {
    const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken

    if (!incomingRefreshToken) {
        throw new ApiError(401, "Unauthorized access")
    }



    try {
        const decodedRefreshToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET)

        const user = await User.findById(decodeToken?._id)
        if (!user) {
            throw new ApiError(401, "Invaild refresh token")
        }

        if (incomingRefreshToken !== user?.refreshToken) {
            throw new ApiError(401, "Refresh token in expired")

        }

        const options = {
            httpOnly: true,
            secure: true
        }

        const { accessToken, refreshToken: newRefreshToken } = await generateAccessAndRefreshToken(user._id)

        user.refreshToken = newRefreshToken;
        await user.save()
        
        return res
        .status(200)
        .cookie("accessToken",accessToken,options)
        .cookie("refreshToken",newRefreshToken,options)
        .json(
            new ApiResponse(
                200,{
                    accessToken,refreshToken:newRefreshToken
                },
                "Access Token Refreshed"
            )
        )


    } catch (error) {
        throw new ApiError(401, "Invalid refresh token")

    }
})

const forgotPasswordRequest = asyncHandler (async(req,res)=>{

    const {email} = req.body

    const user = await User.findOne({email})
    
    if (!user) {
        throw new ApiError(404,"User does not exists,[]");  
    }

    const{unHashedToken,hashedToken,tokenExpiry} = user.generateTemporaryToken()

    user.forgotPasswordToken = hashedToken
    user.forgotPasswordExpiry= tokenExpiry

    await user.save({validateBeforeSave:false})

        await sendEmail({
        email: user.email,
        subject: "Password reset",
        mailgenContent: forgotPasswordEMailgenContent(
            user.username,
            `${process.env.FORGOT_PASSWORD_REDIRECT_URL}/$${unHashedToken}`
        ),
    });
    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                {},
                "Password reset mail has been sent on your emailid"
            )
        )
}) 




const resetForgotPassword = asyncHandler (async(req,res)=>{
    const {resetToken} = req.params
    const {newPassword} = req.body

    let hashedToken = crypto
        .createHash("sha256")
        .update(resetToken)
        .digest("hex")

        await User.findOne({
            forgotPasswordToken:hashedToken,
            forgotPasswordExpiry:{$gt:Date.now()}
        })

        if (!user) {
            throw new ApiError(489,"Token is invalid or expired");
            
        }

        user.forgotPasswordExpiry = undefined
        user.forgotPasswordToken = undefined
        user.password = newPassword
        await user.save({validateBeforeSave:false})

        return res
            .status(200)
            .json(
                ApiResponse(200,{},"Password reset successfully"));

    }) 
const changeCurrentPassword = asyncHandler (async(req,res)=>{
    const {oldPassword,newPassword} = req.body

const user = await User.findById(req.user?._id);

const isPasswordValid = await user.isPasswordCorrect(oldPassword)

if(!isPasswordValid){
    throw new ApiError(400,"invalid old password")
}

user.password = newPassword
await user.save({
    validateBeforeSave:false
})

 return res
            .status(200)
            .json(
                ApiResponse(200,
                    {},
                "Password changed successfully")
            );


}) 

// const getCurrentUser = asyncHandler (async(req,res)=>{}) 


export {
    login,
    logoutUser,
    verifyEmail,
    registerUser,
    getCurrentUser,
    refreshAccessToken,
    resetForgotPassword,
    changeCurrentPassword,
    forgotPasswordRequest,
    resendEmailVerification,
    generateAccessAndRefreshToken

};


```

# src/controllers/healthcheckup.js

```js
import { ApiResponse } from '../utils/api-response.js';

const healthCheck = (req, res) => {
    try {
        res
        .status(200)
        .json(
            new ApiResponse(200,{message:"Server is running"}));
    } catch (error) {}
};

export {healthCheck};
```

# src/controllers/project.controller.js

```js
import { User } from "../models/usermodules.js";
import Project from "../models/project.models.js";
import ProjectMember from "../models/projectmember.models.js";

import { ApiResponse } from "../utils/api-response.js";

import { ApiError } from "../utils/api - error.js";

import {asyncHandler} from "../utils/async.handler.js"

import mongoose from "mongoose";

import { UserRolesEnum } from "../utils/constant.js";

const getProjects = asyncHandler(async (req, res) => {
    //test
});

const getProjectById = asyncHandler(async (req, res) => {
    //test
});

const createProjects = asyncHandler(async (req, res) => {
    const {name, description} = req.body

const Project = await Project.create({
    name,
    description,
    createdBy: new mongoose.Types.ObjectId(req.user._id),

});

await ProjectMember.create(
    {
        user: new mongoose.Types.ObjectId(req.user._id),
        project: new mongoose.Types.ObjectId(project._id),
        role: UserRolesEnum.ADMIN
    } 
)

    return res
        .status(201)
        .json(
            new ApiResponse(
                201,
                Project,
                "Project created Successfully"
            )
        )

});
const updateProjects = asyncHandler(async (req, res) => {
const {name, description} = req.body  
const {projectId} = req.params

    

});

const deleteProjects = asyncHandler(async (req, res) => {
    //test
});

const addMembersToProject = asyncHandler(async (req, res) => {
    //test
});

const getProjectMember = asyncHandler(async (req, res) => {
    //test
});

const getProjectMember = asyncHandler(async (req, res) => {
    //test
});

const getProjectMember = asyncHandler(async (req, res) => {
    //test
});

const updateProjectRole = asyncHandler(async (req, res) => {
    //test
});

const deleteMember = asyncHandler(async (req, res) => {
    //test
});

export {
    getProjects,
    deleteMember,
    createProjects,
    updateProjects,
    deleteProjects,
    getProjectById,
    getProjectMember,
    getProjectMember,
    getProjectMember,
    updateProjectRole,
    addMembersToProject
}

```

# src/db/mongodb.js

```js
import mongoose from "mongoose";

const connectDB = async () => { 

try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log(" MongoDB connected Successfully");
    
} catch (error) {
    console.log("MongoDB Connection Problem", error);
    process.exit(1);

}
};
export default connectDB



```

# src/index.js

```js
import dotenv from "dotenv";
dotenv.config({
    path: "./.env"
});
import app from "./app.js"; // This already holds your Express configuration instance
import connectDB from "./db/mongodb.js";

// Load your system environment configurations

const port = process.env.PORT || 8000;

// Test print out variables to verify .env is reading values correctly
console.log("👉 Target DB Name configuration value:", process.env.database);
console.log("🚀 Starting backend deployment pipeline...");

// Connect to the database first, and ONLY start listening once connection is established
connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`✨ Success! Server is actively listening at: http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection entry error:", err);
    process.exit(1);
  });
```

# src/middlewares/auth.middleware.js

```js
import { User } from "../models/usermodules.js";
import { ApiError } from "../utils/api - error.js";
import { asyncHandler } from "../utils/async.handler.js";
import jwt from "jsonwebtoken"

export const verifyJWT = asyncHandler(async (req, res, next) => {
    const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer", "").trim();

    if (!token) {
        throw new ApiError(401, "unauthorized request")
    }

    try {
        const decodedToken = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET)
        const user = await User.findById(decodedToken?._id).select("-password -refreshToken -emailVerificationToken -emailVerificationExpiry",
        );

        if (!user) {
            throw new ApiError(401, " Invalid access token");
        }
        req.user = user;
        next();
    } catch (error) {
        throw new ApiError(401, " Invalid access token");
    }

});
```

# src/middlewares/validator.middleware.js

```js
import {validationResult}  from 'express-validator';

import {ApiError } from "../utils/api - error.js"

export const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
        return next();
    }
    const extractedErrors = [];
    errors.array().map((err)=>
         extractedErrors.push({ 
        [err.param]: err.msg }),
    );

    throw new ApiError(422, "Data is not valid", extractedErrors);
};
```

# src/models/note.models.js

```js
import mongoose, { Schema } from "mongoose";

const projectNoteSchema = new Schema({
    project: {
        type: Schema.Types.ObjectId,
        ref: "Project",
        required: true
    },
    createdById: {
        type: String,
        ref: "User",
        required: true
    },
    content: {
        type: String,
        required: true
    }
},
    { timestamps: true }
);

export const ProjectNote = mongoose.model("ProjectNote", projectNoteSchema);
```

# src/models/project.models.js

```js
import mongoose, { Schema } from "mongoose";

const projectSchema = new Schema({
    name:{
        type:String,
        required:true,
        unique:true,
        trim:true
    },
    description:{
        type:String,

    },
    createdBy:{
        type: Schema.Types.ObjectId,
        ref: "User",
        required : true
    }
},
    {timestamps:true})

export const Project = mongoose.Model("Project",projectSchema);
```

# src/models/projectmember.models.js

```js
import mongoose, { Schema } from "mongoose";
import {AvailableUserRole, UserRolesEnum} from "../utils/constant.js"
import { Project } from "./project.models.js";

const projectMemberSchema = new Schema({
    user:{
        type: Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    Project:{
        type: Schema.Types.ObjectId,
        ref:"Project" ,
        required:true
    },
    role:{
        type:String,
        enum:AvailableUserRole,
        default:UserRolesEnum.MEMEBR
    }
},
    
{timestamps:true})

export const ProjectMember = mongoose.Model("ProjectMember",projectMemberSchema);
```

# src/models/subtask.models.js

```js
import mongoose, { Schema, Types } from "mongoose";

const subTaskSchema = new Schema({
    title:{
        type:String,
        required:true,
        trim:true  
    },
    task:{
        type:Schema.Types.ObjectId,
        ref:"Tasks",
        required:true
    },
    isCompleted:{
        type:Boolean,
        default:false
    },
    createdBy:{
        type:Schema.Types.ObjectId,
        ref : "User",
        required:true
    }
},
{timestamps:true})

export const SubTask = mongoose.model("SubTask",subTaskSchema);


```

# src/models/task.models.js

```js
import mongoose, { Schema } from "mongoose";

import { AvailableTaskStatues, TaskStatusEnum } from "../utils/constant.js";

const taskSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: String,
    project: {
        type: Schema.Types.ObjectId,
        ref: "Project",
        required: true
    },
    assingedTo: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    assingedBy: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    status: {
        type: String,
        enum: AvailableTaskStatues,
        default: TaskStatusEnum.TODO
    },
    attachment: {
        type: [{
            url: String,
            mimetype: String,
            size: Number
        },
        ],
        default: [],
    }
},
    { timestamps: true }
);

export const task = mongoose.model("Task", taskSchema);
```

# src/models/usermodules.js

```js
import mongoose, { Schema } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import crypto from "crypto";

const userSchema = new Schema(
    {
        avatar: {
            type: {
                url: String,
                localPath: String,
            },
            default: {
                url: "https://placehold.co/200x200",
                localPath: ""
            }
        },
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            index: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
        },
        fullName: {
            type: String,
            trim: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"]
        },
        emailVerified: {
            type: Boolean,
            default: false
        },
        refreshToken: {
            type: String,
        },
        forgotPasswordToken: {
            type: String,
        },
        forgotPasswordExpiry: {
            type: Date
        },
        emailVerificationToken: {
            type: String
        },
        emailVerificationExpiry: {
            type: Date
        }
    }, 
    {
        timestamps: true
    }
);

// Modern Mongoose pre-save hook handles promises automatically (no next param needed)
userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }
    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordCorrect = async function (password) {
    return await bcrypt.compare(password, this.password);
};

userSchema.methods.generateAccessToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn: process.env.ACCESS_TOKEN_EXPIRY
        }
    );
};

userSchema.methods.generateRefreshToken = function () {
    return jwt.sign(
        {
            _id: this._id,
            email: this.email,
            username: this.username
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn: process.env.REFRESH_TOKEN_EXPIRY
        }
    );
};

// Attached directly to schema methods BEFORE compiling the model export
userSchema.methods.generateTemporaryToken = function () {
    const unHashedToken = crypto.randomBytes(20).toString("hex");
    const hashedToken = crypto
        .createHash("sha256")
        .update(unHashedToken)
        .digest("hex");

    const tokenExpiry = Date.now() + (20 * 60 * 1000); 
    
    return { unHashedToken, hashedToken, tokenExpiry };
};

export const User = mongoose.model("User", userSchema);

```

# src/routes/auth.route.js

```js
import { Router } from "express";
// import {login} from "../controllers/auth.controller.js";
import {
    registerUser,
    login,
    logoutUser,
    verifyEmail,
    refreshAccessToken,
    forgotPasswordRequest,
    resetForgotPassword,
    getCurrentUser,
    changeCurrentPassword,
    resendEmailVerification
} from "../controllers/auth.controller.js";

import { validate } from "../middlewares/validator.middleware.js";
import { userChangeCurrentPasswordValidator, userForgotPasswordValidator, userLoginValidator, userResetForgotPasswordValidator } from "../validators/index.js";
import { userRegisterValidator } from "../validators/index.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";
import { verify } from "crypto";

const router = Router();
//unsecured route
router.route("/register").post(userRegisterValidator(), validate,
    registerUser);

router.route("/login").post(userLoginValidator(),
    validate, login);

router.route("/verify-eamil/:verificationToken").get(verifyEmail);
router.route("/refresh-token").post(refreshAccessToken);
router.route("/forgot-password ").post((userForgotPasswordValidator)(), validate, forgotPasswordRequest);

router.route("/reset-password/:resetToken").post(userResetForgotPasswordValidator(), validate, resetForgotPassword);
//Secure route
router.route("/logout").post(verifyJWT, logoutUser);
router.route("/current-user").post(verifyJWT, getCurrentUser);

router.route("/change-password")
.post(verifyJWT,
userChangeCurrentPasswordValidator(),
validate,
changeCurrentPassword);

router.route("/resend-email-verification").post(verifyJWT, resendEmailVerification);



export default router;       
```

# src/routes/healthcheckuproutes.js

```js
import { Router } from "express";

import { healthCheck } from "../controllers/healthcheckup.js";


const router = Router();

router.route("/").get(healthCheck);

export default router; 
```

# src/utils/api - error.js

```js
class ApiError extends Error {
    constructor(
        statusCode,
        message = "Something went wrong",
        errors = [],
        stack = ""

    ){
        super(message)
        this.statusCode = statusCode
        this.data = null
        this.message = message
        this.succsess = false
        this.error = errors

        if(stack){
            this.stack = stack
        }else{
            Error.captureStackTrace(this,this.constructor)
        }
    }
}

export {ApiError};
```

# src/utils/api-response.js

```js
class ApiResponse {
    constructor(statusCode, data, message = "Success") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400;
    }
}

export { ApiResponse };
```

# src/utils/async.handler.js

```js
const asyncHandler = (requestHandler) => {
  return (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

export { asyncHandler };
```

# src/utils/constant.js

```js
export const UserRolesEnum = {
    ADMIN: "admin",
    PROJECT_ADMIN: "project_admin",
    MEMEBR: "member"
}
export const AvailableUserRole  =  Object.values(UserRolesEnum)

export const TaskStatusEnum = {
    TODO : "todo",
    IN_PROGRESS:"in_progress",
    DONE: "done"
}

export const AvailableTaskStatues=Object.values(TaskStatusEnum);

```

# src/utils/mail.js

```js

import Mailgen from "mailgen";
import nodemailer from "nodemailer";

// ==============================
// Email Configuration
// ==============================
const EMAIL_CONFIG = {
    // Add the Mailtrap string directly as a fallback if the env variable isn't ready
    host: process.env.MAILTRAP_SMTP_HOST || "sandbox.smtp.mailtrap.io",
    port: Number(process.env.MAILTRAP_SMTP_PORT) || 2525,
    secure: false,
    auth: {
        user: process.env.MAILTRAP_SMTP_USER || "1795a11d8d16a7",
        pass: process.env.MAILTRAP_SMTP_PASS || "594c9789939815",
    },

    fromAddress:
        process.env.EMAIL_FROM || "mail@example.com",
};

// ==============================
// Send Email Utility
// ==============================
const sendEmail = async ({
    email,
    subject,
    mailgenContent,
}) => {

    try {

        // ==============================
        // Mailgen Setup
        // ==============================
        const mailGenerator = new Mailgen({
            theme: "default",

            product: {
                name: "Task Manager",

                link:
                    process.env.CLIENT_URL ||
                    "https://taskmanagerlink.com",
            },
        });

        // Generate HTML + Plain Text
        const emailHtml =
            mailGenerator.generate(mailgenContent);

        const emailText =
            mailGenerator.generatePlaintext(mailgenContent);

        // ==============================
        // Nodemailer Transport
        // ==============================
        const transporter =
            nodemailer.createTransport({

                host: EMAIL_CONFIG.host,

                port: EMAIL_CONFIG.port,

                auth: {
                    user: EMAIL_CONFIG.auth.user,
                    pass: EMAIL_CONFIG.auth.pass,
                },
            });

        // ==============================
        // Mail Options
        // ==============================
        const mailOptions = {

            from: `"Task Manager" <${EMAIL_CONFIG.fromAddress}>`,

            to: email,

            subject: subject,

            text: emailText,

            html: emailHtml,
        };

        console.log("Sending email...");

        // ==============================
        // Send Mail
        // ==============================
        await transporter.sendMail(mailOptions);

        console.log(
            `Email sent successfully to ${email}`
        );

        return true;

    } catch (error) {

        console.error(
            "Mail Sending Error:",
            error.message
        );

        throw error;
    }
};

// ==============================
// Verification Email Template
// ==============================
const emailVerificationMailgenContent = (
    username,
    verificationUrl
) => {

    return {
        body: {

            name: username,

            intro:
                "Welcome to Task Manager! We're excited to have you on board.",

            action: {

                instructions:
                    "To verify your email, click the button below:",

                button: {
                    color: "#67009e",

                    text: "Verify Email",

                    link: verificationUrl,
                },
            },

            outro:
                "If you did not create this account, you can ignore this email.",
        },
    };
};

// ==============================
// Forgot Password Template
// ==============================
const forgotPasswordEMailgenContent = (
    username,
    resetUrl
) => {

    return {
        body: {

            name: username,

            intro:
                "We received a password reset request for your account.",

            action: {

                instructions:
                    "Click the button below to reset your password:",

                button: {
                    color: "#67009e",

                    text: "Reset Password",

                    link: resetUrl,
                },
            },

            outro:
                "If you did not request this, you can safely ignore this email.",
        },
    };
};

export {
    sendEmail,
    emailVerificationMailgenContent,
    forgotPasswordEMailgenContent,
};


```

# src/validators/index.js

```js
import {body} from 'express-validator';

const userRegisterValidator = () => {
    return[
        body("email")
            .trim()
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Please provide a valid email"),
        body("username")
            .trim()
            .notEmpty()
            .withMessage("Username is required")
            .isLowercase()
            .isLowercase("Username must be lower")
            .isLength({min : 3})
            .withMessage("Username must be at least 3 characters long "),
        body("password")
            .trim()
            .notEmpty()
            .withMessage("Password is required"),
        body("fullName")
            .optional()
            .trim()            


    ]
}

const userLoginValidator = () => {
    return[
        body("email")
        .optional()
        .isEmail()
        .withMessage("Please provide a valid email"),
        body("password")
            .notEmpty()
            .withMessage("Password is required"),
    ];
};

const userChangeCurrentPasswordValidator = () => {
    return[
        body("oldPassword").notEmpty().withMessage("old password is required"),
        body("newPassword").notEmpty().withMessage("New password is required"),
    ]
}

const userForgotPasswordValidator = () => {
    return[
        body("email")
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid")
    ]
}

const userResetForgotPasswordValidator = () => {
    return[
        body("newPassword")
            .notEmpty()
            .withMessage("Email is required")
            .isEmail()
            .withMessage("Email is invalid")
    ]
}
export{ 
    userLoginValidator,
    userRegisterValidator,
    userForgotPasswordValidator,
    userResetForgotPasswordValidator,
    userChangeCurrentPasswordValidator
};

```

