const express = require("express");
const path = require("path");
const authLoginRoutes = require("./src/routes/authLoginRoutes");
const authRegisterRoutes = require("./src/routes/authRegisterRoutes");
const summaryRoutes = require("./src/routes/summaryRoutes");
const analyzeRoutes = require("./src/routes/analyzeRoutes");
const fixSpellRoutes = require("./src/routes/fixSpellRoutes");
const convertRoutes = require("./src/routes/convertRoutes");
const exportWordRoutes = require("./src/routes/exportWordRoutes");
const exportPdfRoutes = require("./src/routes/exportPdfRoutes");

const app = express();

//cho phép phân tích dữa liệu dạng json được gửi từ client lên
app.use(express.json());

//phục vụ cho file web tĩnh
app.use(express.static(path.join(__dirname, './src/public')));

// phân tích dữ liệu form bằng (POST method) dùng khi người dùng submit
app.use(express.urlencoded({ extended: true }));

app.use("/handleFunction", summaryRoutes);
app.use("/handleFunction", analyzeRoutes);
app.use("/handleFunction", fixSpellRoutes);
app.use("/handleFunction", convertRoutes);
app.use("/exportFile", exportWordRoutes);
app.use("/exportFile", exportPdfRoutes);

app.use("/", authLoginRoutes);
app.use("/register", authRegisterRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
});