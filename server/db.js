const  Pool =require('pg').Pool;


const pool =new Pool({
    user:"postgres",
    password:"shreyansh@123",
    host:"localhost",
    database:"perntodo"
});

module.exports =pool;
