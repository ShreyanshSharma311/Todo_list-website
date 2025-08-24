const  Pool =require('pg').Pool;


const pool =new Pool({
    user:"............",
    password:"..........",
    host:"localhost",
    database:"perntodo"
});

module.exports =pool;
