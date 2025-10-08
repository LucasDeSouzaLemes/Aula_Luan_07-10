import express from 'express';
import path from 'path';
import ejsMate from 'ejs-mate';

const app = express();

app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "resources/views"));
app.use(express.static('public'));

const mockUser = { name: 'João Silva' };
const mockUsers = [
    { id: 1, name: 'User1', email: 'user1@example.com' },
    { id: 2, name: 'User2', email: 'user2@example.com' },
    { id: 3, name: 'User3', email: 'user3@example.com' },
    { id: 4, name: 'User4', email: 'user4@example.com' },
    { id: 5, name: 'User5', email: 'user5@example.com' },
    { id: 6, name: 'User6', email: 'user6@example.com' }
];

app.get('/users', (req, res) => {
    res.render("users", {
        header: "Aula 07 - V de Views, SSR e SSG",
        user: mockUser,
        users: mockUsers
    });
});

const PORT = 8888;
app.listen(PORT, () => {
    console.log(`🚀 Servidor demo: http://localhost:${PORT}/users`);
});