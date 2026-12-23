
const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

// Database connection
const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    allowPublicKeyRetrieval: true
});


// ==========================================
// 1. USERS MANAGEMENT
// ==========================================

// 1. Get all users
async function getAllUsers() {
    const [rows] = await db.execute(
        "SELECT * FROM users"
    );
    return rows;
}

// 2. Get user by ID
async function getUserById(userId) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE id = ?",
        [userId]
    );
    return rows[0] || null;
}

// 3. Get user by Email
async function getUserByEmail(email) {
    const [rows] = await db.execute(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );
    return rows[0] || null;
}

// 4. Create user
async function createUser(name, email, password, phone, designation, role) {
    const [result] = await db.execute(
        `INSERT INTO users
        (name, email, password, phone, designation, role)
        VALUES (?, ?, ?, ?, ?, ?)`,
        [name, email, password, phone, designation, role]
    );

    return result.insertId;
}

// 5. Update user
async function updateUser(userId, name, phone, designation) {
    const [result] = await db.execute(
        `UPDATE users
         SET name = ?, phone = ?, designation = ?
         WHERE id = ?`,
        [name, phone, designation, userId]
    );

    return result.affectedRows;
}

// 6. Update user status
async function updateUserStatus(userId, status) {
    const [result] = await db.execute(
        "UPDATE users SET status = ? WHERE id = ?",
        [status, userId]
    );

    return result.affectedRows;
}

// 7. Delete user
async function deleteUser(userId) {
    const [result] = await db.execute(
        "DELETE FROM users WHERE id = ?",
        [userId]
    );

    return result.affectedRows;
}


// ==========================================
// 2. COURSES MANAGEMENT
// ==========================================

// 1. Get all courses
async function getAllCourses() {
    const [rows] = await db.execute(
        "SELECT * FROM courses"
    );
    return rows;
}

// 2. Get course by ID
async function getCourseById(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE id = ?",
        [courseId]
    );

    return rows[0] || null;
}

// 3. Create course
async function createCourse(
    courseName, description, startDate,
    endDate, totalPlannedHours
) {
    const [result] = await db.execute(
        `INSERT INTO courses
        (course_name, description, start_date,
         end_date, total_planned_hours)
         VALUES (?, ?, ?, ?, ?)`,
        [courseName, description, startDate,
         endDate, totalPlannedHours]
    );

    return result.insertId;
}

// 4. Update course
async function updateCourse(
    courseId, courseName, description,
    startDate, endDate, totalPlannedHours
) {
    const [result] = await db.execute(
        `UPDATE courses
         SET course_name = ?,
             description = ?,
             start_date = ?,
             end_date = ?,
             total_planned_hours = ?
         WHERE id = ?`,
        [courseName, description, startDate,
         endDate, totalPlannedHours, courseId]
    );

    return result.affectedRows;
}

// 5. Update course status
async function updateCourseStatus(courseId, status) {
    const [result] = await db.execute(
        "UPDATE courses SET status = ? WHERE id = ?",
        [status, courseId]
    );

    return result.affectedRows;
}

// 6. Delete course
async function deleteCourse(courseId) {
    const [result] = await db.execute(
        "DELETE FROM courses WHERE id = ?",
        [courseId]
    );

    return result.affectedRows;
}

// 7. Get courses by status
async function getCoursesByStatus(status) {
    const [rows] = await db.execute(
        "SELECT * FROM courses WHERE status = ?",
        [status]
    );

    return rows;
}


// ==========================================
// 3. MODULES MANAGEMENT
// ==========================================

// 1. Get all modules
async function getAllModules() {
    const [rows] = await db.execute(
        "SELECT * FROM modules"
    );

    return rows;
}

// 2. Get module by ID
async function getModuleById(moduleId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE id = ?",
        [moduleId]
    );

    return rows[0] || null;
}

// 3. Get modules by course
async function getModulesByCourse(courseId) {
    const [rows] = await db.execute(
        "SELECT * FROM modules WHERE course_id = ?",
        [courseId]
    );

    return rows;
}

// 4. Create module
async function createModule(
    courseId, moduleName, description, plannedHours
) {
    const [result] = await db.execute(
        `INSERT INTO modules
        (course_id, module_name, description, planned_hours)
        VALUES (?, ?, ?, ?)`,
        [courseId, moduleName, description, plannedHours]
    );

    return result.insertId;
}

// 5. Update module
async function updateModule(
    moduleId, moduleName, description, plannedHours
) {
    const [result] = await db.execute(
        `UPDATE modules
         SET module_name = ?,
             description = ?,
             planned_hours = ?
         WHERE id = ?`,
        [moduleName, description, plannedHours, moduleId]
    );

    return result.affectedRows;
}

// 6. Update module status
async function updateModuleStatus(moduleId, status) {
    const [result] = await db.execute(
        "UPDATE modules SET status = ? WHERE id = ?",
        [status, moduleId]
    );

    return result.affectedRows;
}

// 7. Delete module
async function deleteModule(moduleId) {
    const [result] = await db.execute(
        "DELETE FROM modules WHERE id = ?",
        [moduleId]
    );

    return result.affectedRows;
}


// ==========================================
// EXPORT ALL FUNCTIONS
// ==========================================

module.exports = {
    db,

    // Users
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser,

    // Courses
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus,

    // Modules
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};


// ==========================================
// MAIN FUNCTION - TEST DATABASE
// ==========================================

async function main() {
    try {
        console.log("Main begins!");

        // Test connection
        const [connection] = await db.execute(
            "SELECT DATABASE() AS db_name"
        );

        console.log("Connected Database:", connection[0].db_name);


        // Display all users
        console.log("\n========== ALL USERS ==========");
        console.log(await getAllUsers());


        // Display user by ID
        console.log("\n========== USER BY ID ==========");
        console.log(await getUserById(1));


        // Display user by Email
        console.log("\n========== USER BY EMAIL ==========");
        console.log(await getUserByEmail("omkar@gmail.com"));


        // Display all courses
        console.log("\n========== ALL COURSES ==========");
        console.log(await getAllCourses());


        // Display course by ID
        console.log("\n========== COURSE BY ID ==========");
        console.log(await getCourseById(1));


        // Display courses by status
        console.log("\n========== COURSES BY STATUS ==========");
        console.log(await getCoursesByStatus("ACTIVE"));


        // Display all modules
        console.log("\n========== ALL MODULES ==========");
        console.log(await getAllModules());


        // Display module by ID
        console.log("\n========== MODULE BY ID ==========");
        console.log(await getModuleById(1));


        // Display modules by course
        console.log("\n========== MODULES BY COURSE ==========");
        console.log(await getModulesByCourse(1));


        console.log("\nMain goodbye!");
    }
    catch (err) {
        console.log("ERROR:", err.message);
    }
    finally {
        await db.end();
    }
}

// Execute main function
if (require.main === module) {
    main();
}
