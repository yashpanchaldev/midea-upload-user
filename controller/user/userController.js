import "../../routes/auth.js";
import { Base } from "../../service/base.js";

export default class userController extends Base {
  constructor() {
    super();
  }


  async updateProfile(req,res,next){
    try {
        
    } catch (error) {
        this.s =0;
        this.err = error.message
        return this.send_res(res)
    }
  }

}