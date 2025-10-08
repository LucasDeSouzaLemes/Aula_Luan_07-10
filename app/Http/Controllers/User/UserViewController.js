import UserModel from '../../../Models/UserModel.js';

export default async function UserViewController(request, response) {
    const users = await UserModel.findAll();

    return response.render("users", {
        header: "Aula 07 - V de Views, SSR e SSG",
        user: request.user,
        users: users
    });

};
