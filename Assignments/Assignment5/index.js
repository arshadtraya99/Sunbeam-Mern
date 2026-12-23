const {getAllUsers , getUserById , getUserByEmail , createUser , updateUser , updateStatus , deleteUser} = require('./Model/userModel')

// ----------------------User functions------------------------------------------
// getAllUsers();
// getUserById(1)
// getUserByEmail('rahul@gmail.com')
// createUser('Arshad' , 'arshad@gmail.com' , 'pass123' , '1234567890' , 'Developer' , 'Admin' , 'Active')
// updateUser(1 , 'Arshad' , '1224567890' , 'Civil')
// updateStatus(1 , 'Inactive')
// deleteUser(1)


// -----------------Course Function-------------------------------
const courseModel = require('./Model/courseModel');

async function testCourses() {
    await courseModel.getAllCourses();
    await courseModel.getCourseById(1);

    await courseModel.createCourse(
        'Java Programming',
        'Learn Java from basics to advanced',
        '2026-08-01',
        '2026-10-01',
        60
    );

    await courseModel.updateCourse(
        1,
        'Advanced Java Programming',
        'Learn advanced Java concepts',
        '2026-08-01',
        '2026-10-15',
        70
    );

    await courseModel.updateCourseStatus(1, 'completed');

    await courseModel.deleteCourse(1);

}

// testCourses();

// ----------------------------- Module Functions---------------------------------------------
const moduleModel = require('./Model/moduleModel');

async function testModules() {


    await moduleModel.getAllModules();


    await moduleModel.getModuleById(1);


    await moduleModel.getModulesByCourse(1);


    await moduleModel.createModule(
        1,
        'Node.js Advanced',
        'Learn advanced Node.js concepts',
        20
    );


    await moduleModel.updateModule(
        1,
        'JavaScript Advanced',
        'Learn advanced JavaScript concepts',
        25
    );


    await moduleModel.updateModuleStatus(1, 'completed');


    await moduleModel.deleteModule(1);
}

testModules();