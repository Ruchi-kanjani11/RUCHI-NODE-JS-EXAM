import {Router} from "express"
import UserController from "../controllers/UserController.js";

const UserRouter=Router();

//Register
UserRouter.post('/register',UserController.register);

//Login
UserRouter.post('/login',UserController.login);

//delete user account
UserRouter.delete('/delete-user/:id',UserController.deleteUser);

//update user
UserRouter.patch('/update-user/:id',UserController.updateUser);

//get all users
UserRouter.get('/getallusers',UserController.getAllUsers);


export default UserRouter;
