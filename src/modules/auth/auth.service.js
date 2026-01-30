import jwt from "jsonwebtoken"
import { ConflictException, NotFoundErrorException } from '../../common/utils/response/error.response.js'
import {hashValue ,encrypt,compareHash} from '../../common/utils/security/index.js'
import {UserModel} from '../../DB/model/user.model.js'

export const signup = async (inputs) => {
    const  {name ,email,password,phone,age }=inputs
    const emailExist=await UserModel.findOne({email})
    if(emailExist){
        ConflictException("Email is already exist")
    }
    
  const hashedPassword = await hashValue({plainText: password,saltRounds:10});
  const encryptedPhone = encrypt({ plainText: phone })
 
  const user = await UserModel.create({
    name,
    email,
    password: hashedPassword,
    phone: encryptedPhone,
    age
  });

  
  return { _id: user._id, name: user.name, email: user.email };
};

export const login = async ({ email, password }) => {
 
  const user = await UserModel.findOne({ email });
  if (!user) NotFoundErrorException("Invalid email or password");
  const correctPassword= await compareHash({ plainText: password, hashedValue: user.password})
  if(!correctPassword){
    NotFoundErrorException('Invalid email or password')
  }
  
  const token = jwt.sign(
    { userId: user._id.toString() },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );


    return {token}
}
