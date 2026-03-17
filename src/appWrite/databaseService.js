import config from "../config/configEnv";
import { Client, ID, Databases, Query, Storage } from "appwrite";

export class DatabaseService {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(config.appwriteURL)
      .setProject(config.appwriteProjectId);
    
    this.databases = new Databases(this.client);
    this.bucket = new Storage(this.client);
  }

  // post operations

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      await this.databases.createDocument(
        config.appwriteDatabaseId,
        config.appwriteCollectionId,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
          userId,
        }
      );
    } catch (error) {
      console.log("Error: createPost:: databaseService :: ", error);
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      await this.databases.updateDocument(
        config.appwriteDatabaseId,
        config.appwriteCollectionId,
        slug,
        {
          title,
          slug,
          content,
          featuredImage,
          status,
        },
      );
    } catch (error) {
      console.log("Error: updatePost:: databaseService :: ", error);
    }
  }

  async deletePost(slug) {
    try {
      await this.databases.deleteDocument(
        config.appwriteDatabaseId,
        config.appwriteCollectionId,
        slug
      );
      return true;
    } catch (error) {
      console.log("Error: deletePost:: databaseService ::", error);
      return false;
    }
  }

  async getPost(slug){
    try {
      return await this.databases.getDocument(
        config.appwriteDatabaseId,
        config.appwriteCollectionId,
        slug
      )
    } catch (error) {
      console.log("Error: getPost:: databaseService :: ", error);
      return false;
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]){
    try {
      return await this.databases.listDocuments(
        config.appwriteDatabaseId,
        config.appwriteCollectionId,
        queries
      )
    } catch (error) {
      console.log("Error: getPosts:: databaseService :: ", error);
      return false;
    }
  }

  // file operations

  async createFile(file){
    try {
      return await this.bucket.createFile(
        config.appwriteBucketId,
        ID.unique(),
        file
      )
    } catch (error) {
      return false;
    }
  }

  async deleteFile(fileId){
    try {
      await this.bucket.deleteFile(
        config.appwriteBucketId,
        fileId
      )
      return true;
    } catch (error) {
      console.log("Error: deleteFile:: databaseService :: ", error);
      return false;
    }
  }

  getFilePreview(fileId){
    try {
      return this.bucket.getFilePreview(
        config.appwriteBucketId,
        fileId
      )
    } catch (error) {
      console.log("Error: getFilePreview:: databaseService :: ", error);
      return false;
    }
  }
}

const databaseService = new DatabaseService();

export default databaseService;
