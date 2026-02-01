import Joi from "joi";

export const staffSchema = Joi.object({
  branch: Joi.string().required(),
  username: Joi.string().min(3).required(),
  password: Joi.string().min(6).required(),
  birthDate: Joi.date().required(),
  gender: Joi.string().valid("male", "female").required(),
  role: Joi.string().valid("Staff", "Admin").required()
});
