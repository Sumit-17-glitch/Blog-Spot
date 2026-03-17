import { Client, Account, ID } from "appwrite";
import config from "../config/configEnv";

export class AuthService {
  client = new Client();
  account;

  constructor() {
    this.client
      .setEndpoint(config.appwriteURL)
      .setProject(config.appwriteProjectId);
    this.account = new Account(this.client);
  }

  async createAccount({ email, password, name }) {
    try {
      const userAccount = await this.account.create(ID.unique(), email, password, name);
      if (userAccount) {
        return this.login({email, password})
      } else {
        return userAccount;
      }
    } catch (error) {
      console.log("error at appWrite:: authService :: userAccount ::" , error);
      
    }
  }

  async login({ email, password }) {
    try {
      return await this.account.createEmailPasswordSession(email, password);
    } catch (error) {
      console.log("error at appWrite:: authService :: login ::" , error);
    }
  }

  async getCurrentUser(){
    try {
        return await this.account.get();
    } catch (error) {
        if(error.code === 401) {
            return null;  // User not logged in, return null silently
        }
        console.log("error at appWrite:: authService :: getCurrentUser ::" , error);
    }
  }

  async logOut() {
    try {
        return await this.account.deleteSessions();
    } catch (error) {
        console.log("error at appWrite:: authService :: logOut" , error);

    }
  }
}

const authService = new AuthService();

export default authService;
