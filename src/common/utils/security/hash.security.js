import  bcrypt from 'bcrypt'
export const hashValue = async ({ plainText, saltRounds }) => {
  return await bcrypt.hash(plainText, saltRounds);
};

export const compareHash = async ({ plainText, hashedValue }) => {
  return await bcrypt.compare(plainText, hashedValue);
};