const db = require('../config/db')

async function getAllUsers() {
    try {
        const sql = 'select * from users';
        const [rows] = await db.execute(sql);
        console.log(rows)
    }catch(err) {
        console.log(err)
    }
}

async function getUserById(id) {
    try{
        const sql = 'select * from users where user_id = ?';

        const [row] = await db.execute(sql , [id]);
        console.log(row)
    }catch(err) {
        console.log(err);
    }
}
async function getUserByEmail(email) {
    try{
        const sql = 'select * from users where email = ?';

        const [row] = await db.execute(sql , [email]);
        console.log(row)
    }catch(err) {
        console.log(err);
    }
}
async function createUser(name , email , password , phone , designation , role , status) {
    try{
        const sql = 'Insert into users (name , email , password , phone , designation , role, status) values (? , ? , ? , ? , ? , ? , ?)';

        const [rows] = await db.execute(sql , [name , email , password , phone , designation , role , status])
        console.log('User Entered Successfully')
    }catch(err) {
        console.log(err);
    }
}
async function updateUser(id , name , phone , designation) {
    try{
        const sql = 'update users set name = ? , phone = ? , designation = ? where user_id = ?';

        const [row] = await db.execute(sql , [name , phone , designation , id])
        console.log('User updated Successfully' , row.affectedRows)
    }catch(err) {
        console.log(err);
    }
}

async function updateStatus(id , status) {
    try{
        const sql = 'update users set status = ? where user_id = ?';

        const [row] = await db.execute(sql , [status , id])
        console.log('User updated Successfully' , row.affectedRows)
    }catch(err) {
        console.log(err);
    }
}
async function deleteUser(id) {
    try{
        const sql = 'Delete from users where user_id = ?';

        const [row] = await db.execute(sql , [id])
        console.log('User updated Successfully' , row.affectedRows)
    }catch(err) {
        console.log(err);
    }
}

module.exports = {getAllUsers , getUserById , getUserByEmail , createUser , updateUser , updateStatus , deleteUser}