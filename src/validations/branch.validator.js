import Joi from "joi";

export const branchSchema = Joi.object({
  name: Joi.string().min(3).required(),
  address: Joi.string().min(5).required(),
  time: Joi.string().optional()
});
