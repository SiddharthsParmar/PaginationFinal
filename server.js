const express =  require("express");
const mysql = require("mysql2")
const ejs = require("ejs")


const app = express()
app.use(express.static("public"))
app.set('view engine', 'ejs')
const port = 9000;
app.listen(9000,()=>{
    console.log("hello");
    
})
let con = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'Dev@Mysql',
    database:"student_data",
    dateStrings:true
})

con.connect(function(err){
    if (err) throw err;
console.log("error here" , err);
console.log("connected successfully");

})






app.get("/",(req,res)=>{
    res.send(  `server running on ${port}`)
})
const name  = "siddharth"
app.get("/pagination",(req,res)=>{

    const page = parseInt(req.query.page) || 1;
    const limit = 100;
    const offset = (page - 1) * limit;

    const sortColumn = req.query.sort || "student_id";
    const order = req.query.order || "ASC";
    const search = req.query.search || "";
    const validColumns = ["student_id","student_fname","student_city"];

    const column = validColumns.includes(sortColumn) ? sortColumn : "student_id";
    const direction = order === "DESC" ? "DESC" : "ASC";
const sql = `
SELECT * 
FROM students_new_table
WHERE student_fname LIKE '%${search}%'
OR student_city LIKE '%${search}%'
ORDER BY ${column} ${direction}
LIMIT ${limit} OFFSET ${offset}
`;

    const countQuery = `
SELECT COUNT(*) as total
FROM students_new_table
WHERE student_fname LIKE '%${search}%'
OR student_city LIKE '%${search}%'
`;

    con.query(countQuery,(err,countResult)=>{
        if(err) throw err;

        const totalRecords = countResult[0].total;
        const totalPages = Math.ceil(totalRecords / limit);

        con.query(sql,(err,result)=>{
            if(err) throw err;

            res.render("index",{
                result,
                page,
                totalPages,
                sort:column,
                order:direction,
                search
            });
           
        });
     
    });

});
// app.get(`/pagination`,(req,res)=>{
//     const sort = req.query.sort;
//     console.log(sort);
//     const sqlquery = `select * from student_new_table ORDER BY ${sort} ASC`
//     con.query(sqlquery,(err,result)=>{
//         if (err) throw err;
//         console.log(result);
        
        
//         res.render("index",{result,name})
//     })
//     // res.render("index",{result,name})
    
// })

