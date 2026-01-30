import { ConflictException, NotFoundErrorException } from '../../common/utils/response/error.response.js'
import {UserModel} from '../../DB/model/user.model.js'
export const updateUser=async({userId,updates})=>{
    
  if ("password" in updates) {
    delete updates.password;
  }

  if (updates.email) {
    const exist = await UserModel.findOne({ email: updates.email, _id: { $ne: userId } });
    if (exist) {
        ConflictException("Email already exists");
    }
  }
  const user = await UserModel.findByIdAndUpdate(userId, updates, ).select("-password -phone");
  if (!user) {
    NotFoundErrorException("User not found");
  }
  Object.assign(user,updates)
  await user.save()
  user.password=undefined
  user.phone=undefined
  return user;
};
export const deleteUser=async({userId})=>{
    const user=await UserModel.findByIdAndDelete(userId).select("-password");
    if(!user){
        NotFoundErrorException('User Not Found')
    }
    return user
}
export const getUser=async({userId})=>{
    const user=await UserModel.findById(userId);
    if(!user){
        NotFoundErrorException('User Not Found')
    }
    return user
}

