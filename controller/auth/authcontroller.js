import "../../routes/auth.js";
import { Base } from "../../service/base.js";

export default class AuthController extends Base {
  constructor() {
    super();
  }

  async signup(req, res, next) {
    try {
      if (this.varify_req(req, ["email", "password"])) {
        this.s = 0;
        return this.send_res(res)
      }

      const { name, email, password } = req.body

      const existEmail = await this.selectOne("SELECT id FROM users WHERE email = ?", email)
      if (existEmail) {
        this.s = 0;
        this.m = "email Already exist"
        return this.send_res(res)
      }

      const passwordHash = await this.generate_password(password);

      const userId = await this.insert("INSERT INTO users (name,email,password) VALUES (?,?,?) ", [name, email, passwordHash])
      console.log(userId)
      if (!userId) {  
        this.s = 0;
        this.m = "Failed to create user.";
        return this.send_res(res);
      }

      const apikey = await this.generate_apikey(userId);
      const token = await this.generate_token(userId);


      await this.insert(
        `INSERT INTO user_auth(user_id, apikey,token)
       VALUES (?, ?, ?)`,
        [userId, apikey,token]
      );
      this.s = 1;
      this.m = "Signup successful.";
      return this.send_res(res)

    } catch (err) {
      this.err = err.message;
    }
  }

  async login(req, res, next) {
  try {
    if (this.varify_req(req, ["email", "password"])) {
      this.s = 0;
      return this.send_res(res);
    }

    const { email, password } = req.body;

    // Check user
    const user = await this.selectOne(
      "SELECT id, password FROM users WHERE email = ?",
      email
    );
    console.log(user)

    if (!user) {
      this.s = 0;
      this.m = "Invalid email or password";
      return this.send_res(res);
    }

    // Compare password
    const isMatch = await this.check_password( user.password,password);
    console.log(isMatch)
    if (!isMatch) {
      this.s = 0;
      this.m = "Invalid email or password";
      return this.send_res(res);
    }


    const credi = await this.selectOne("SELECT apikey,token FROM user_auth WHERE user_id = ?",[user.id])


    this.s = 1;
    this.m = "Login successful";
    this.r = { userId:user.id,credi };

    return this.send_res(res);

  } catch (err) {
    this.err = err.message;
    return this.send_res(res);
  }
}

}