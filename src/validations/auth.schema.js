import Joi from "joi";

export const registerSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("superadmin","admin","staff").required(),
  branch: Joi.string().optional(),
  birthdate: Joi.date().optional(),
  gender: Joi.string().valid("male","female").optional()
});



export const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});
