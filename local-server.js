import './bootstrap/app.js';
import express from 'express';
import path from 'path';
import ejsMate from 'ejs-mate';
import cookieParser from 'cookie-parser';

const app = express();

app.use(express.json());
app.use(cookieParser());
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "resources/views"));
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Mock UserModel para teste local
const mockUsers = [
    { id: 1, name: 'User1', email: 'user1@example.com' },
    { id: 2, name: 'User2', email: 'user2@example.com' },
    { id: 3, name: 'User3', email: 'user3@example.com' },
    { id: 4, name: 'User4', email: 'user4@example.com' },
    { id: 5, name: 'User5', email: 'user5@example.com' },
    { id: 6, name: 'User6', email: 'user6@example.com' }
];

// Controller modificado para usar mock
async function UserViewController(request, response) {
    const users = mockUsers; // Simula UserModel.findAll()
    
    return response.render("users", {
        header: "Aula 07 - V de Views, SSR e SSG",
        user: request.user,
        users: users
    });
}

// Middleware JWT simplificado para teste
function JwtVerifyViewMiddleware(request, response, next) {
    // Simula usuário logado
    request.user = { name: 'João Silva', email: 'joao@test.com' };
    next();
}

// Rotas
app.get('/users', JwtVerifyViewMiddleware, UserViewController);
app.get('/', (req, res) => {
    res.send('<h1>Teste Local</h1><p><a href="/users">Ir para /users</a></p>');
});

const PORT = 3333;
app.listen(PORT, () => {
    console.log(`🚀 Servidor local: http://localhost:${PORT}/users`);
    console.log('📝 Testando implementação SSR sem Docker');
});