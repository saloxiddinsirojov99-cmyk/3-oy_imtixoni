import bcrypt from "bcrypt";

export const hash = (data) => bcrypt.hash(data, 10);
export const compare = (data, hashed) => bcrypt.compare(data, hashed);
