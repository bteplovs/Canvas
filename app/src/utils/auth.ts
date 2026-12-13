import type { CreateUserRequest, LoginUserRequest } from "@/types/user";
import { api } from "./axios";

export default class UsersService {
  static async login(req: LoginUserRequest) {
    const { data } = await api.post('/login', req);
    return data;
  }

  static async register(req: CreateUserRequest) {
    const { data } = await api.post('/register', req);
    return data;
  }

  // TODO: implement getUser
  // static async get() {
  //   const { data } = await api.get('/');
  //   return data;
  // }

  static async me() {
    const { data } = await api.post('/me');
    return data;
  }
}








// default export auth;
