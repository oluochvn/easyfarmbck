import express from "express";

const app = express();
const port = 3000;
const users = [];

app.use(express.json());
app.get("/", (req, res) => res.send("testing"));
app.post("/register", (req, res) => {
    const { username, email, password } = req.body || {};
    if (
        typeof username !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string" ||
        !username.trim() ||
        !email.trim() ||
        !password
    ) {
        return res.status(400).json({ message: "Username, email, and password are required" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const exists = users.find((user) => user.email === normalizedEmail);
    if (exists) {
        return res.status(409).json({ message: "Email is already registered" });
    }
    users.push({ username: username.trim(), email: normalizedEmail, password });
    return res.status(201).json({ message: "Registration successful" });
});
app.post("/login", (req, res) => {
    const { email, password } = req.body || {};
    if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
        return res.status(400).json({ message: "Email and password are required" });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find((item) => item.email === normalizedEmail);

    if (!user || user.password !== password) {
        return res.status(401).json({ message: "Invalid email or password" });
    }
    return res.json({ message: "Login successful", username: user.username });
});
app.post("/update-password", (req, res) => {
    const { email, currentPassword, newPassword } = req.body || {};
    if (
        typeof email !== "string" ||
        typeof currentPassword !== "string" ||
        typeof newPassword !== "string" ||
        !email.trim() ||
        !currentPassword ||
        !newPassword
    ) {
        return res.status(400).json({
            message: "Email, current password, and new password are required",
        });
    }
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find((item) => item.email === normalizedEmail);
    if (!user || user.password !== currentPassword) {
        return res.status(401).json({ message: "Invalid email or current password" });
    }

    user.password = newPassword;
    return res.json({ message: "Password updated" });
});

app.listen(port, () => console.log(`running on port ${port}`));
