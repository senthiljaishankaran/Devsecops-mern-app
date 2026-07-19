import Joi from 'joi';

const signupValidation = (data: unknown) => {
  const schema = Joi.object({
    name: Joi.string().min(6).max(255).required(),
    email: Joi.string().min(6).max(255).required().email(),
    password: Joi.string().min(8).max(128).required()
  });

  return schema.validate(data);
};

const loginValidation = (data: unknown) => {
  const schema = Joi.object({
    email: Joi.string().min(6).max(255).required().email(),
    password: Joi.string().min(8).max(128).required()
  });

  return schema.validate(data);
};

const updateProfileValidation = (data: unknown) => {
  const schema = Joi.object({
    name: Joi.string().min(6).max(255).required(),
    email: Joi.string().min(6).max(255).required().email()
  });

  return schema.validate(data);
};

export { signupValidation, loginValidation, updateProfileValidation };
