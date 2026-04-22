import db from "../db/db";
import { User } from "../models/user";

class UserRepository {

async findALL(){
    const [rows] = await db.execute("SELECT * FROM users");
    return rows;
}

async findById(id : number){
    const [rows]: any = await db.execute("SELECT * FROM users WHERE id = ?" [id]);
    return rows[0];
}

}

export default new UserRepository;