import Joi from "joi";

export const authSchema = Joi.object({
  username: Joi.string().min(3).max(30).required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("Staff", "Admin", "SuperAdmin").required(),
  
  branch: Joi.alternatives()
    .conditional('role', {
      is: Joi.valid('Staff', 'Admin'),
      then: Joi.string().required().messages({
        'any.required': '"branch" is required for Staff/Admin'
      }),
      otherwise: Joi.forbidden().messages({
        'any.unknown': '"branch" should not be provided for SuperAdmin'
      })
    }),

  birthDate: Joi.date().optional(),
  gender: Joi.string().valid("male", "female").optional()
});
export const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});
