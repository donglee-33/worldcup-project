require('dotenv').config();

const express = require('express');
const expressLayouts = require('express-ejs-layouts');
const methodOverride = require('method-override');
const path = require('path');

const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

// MongoDB 연결
connectDB();

// View Engine 설정
app.set('view engine', 'ejs');
app.set('views', './views');

// Layout 사용
app.use(expressLayouts);

// Body Parser
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Static Folder (CSS, 이미지)
app.use(express.static(path.join(__dirname, 'public')));

// PUT, DELETE 사용
app.use(methodOverride('_method'));

// Routes
app.use('/', require('./routes/admin'));

// 404 처리
app.use((req, res) => {
  res.status(404).send('페이지를 찾을 수 없습니다.');
});

// 서버 실행
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});