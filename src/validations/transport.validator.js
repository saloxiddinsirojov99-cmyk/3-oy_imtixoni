import Joi from "joi";

export const transportSchema = Joi.object({
  branch: Joi.string().required(),
  model: Joi.string().min(2).required(),
  color: Joi.string().optional(),
  img: Joi.string().uri().optional(),
  price: Joi.number().min(0).optional(),
  time: Joi.string().optional()
});
