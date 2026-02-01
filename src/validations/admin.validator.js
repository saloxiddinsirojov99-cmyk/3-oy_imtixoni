import Joi from "joi";

export const adminSchema = Joi.object({
  username: Joi.string().min(3).required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid("Admin", "SuperAdmin").required(),
  permissions: Joi.array()
    .items(
      Joi.object({
        permissionModel: Joi.string().required(),
        permission: Joi.array().items(Joi.string().valid("create", "read", "update", "delete"))
      })
    )
    .optional()
});
