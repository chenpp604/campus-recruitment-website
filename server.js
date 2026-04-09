const express = require('express');
const sql = require('mssql');
const bcrypt = require('bcryptjs');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));


const config = {
    user: 'your_username',
    password: 'your_password',
    server: 'localhost', 
    database: 'campus_recruitment',
    options: {
        encrypt: false, // 若使用 Azure 数据库，设置为 true
        trustServerCertificate: true // 开发环境可设置为 true
    }
};


app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        
        const pool = await sql.connect(config);
        
       
        const result = await pool.request()
            .input('username', sql.NVarChar(255), username)
            .query('SELECT * FROM users WHERE username = @username');
        
        if (result.recordset.length > 0) {
            return res.status(400).json({ message: '用户名已存在' });
        }

        
        const hashedPassword = await bcrypt.hash(password, 10);

        
        await pool.request()
            .input('username', sql.NVarChar(255), username)
            .input('password', sql.NVarChar(255), hashedPassword)
            .query('INSERT INTO users (username, password) VALUES (@username, @password)');

        res.status(201).json({ message: '注册成功' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '注册失败' });
    } finally {
        sql.close();
    }
});


app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        
        const pool = await sql.connect(config);
        
        
        const result = await pool.request()
            .input('username', sql.NVarChar(255), username)
            .query('SELECT * FROM users WHERE username = @username');
        
        if (result.recordset.length === 0) {
            return res.status(401).json({ message: '用户名或密码错误' });
        }

        const user = result.recordset[0];
        
        const isPasswordValid = await bcrypt.compare(password, user.password);
        
        if (isPasswordValid) {
            res.status(200).json({ message: '登录成功' });
        } else {
            res.status(401).json({ message: '用户名或密码错误' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: '登录失败' });
    } finally {
        sql.close();
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});