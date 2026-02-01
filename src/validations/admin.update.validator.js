import Joi from "joi";

export const adminUpdateSchema = Joi.object({
  permissions: Joi.array()
    .items(
      Joi.object({
        permissionModel: Joi.string().required(),
        permission: Joi.array().items(Joi.string()).min(1).required()
      })
    )
    .required()
});
