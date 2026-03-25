const VALID_ROLES = ["admin", "editor", "user"];

function validateCreateUser(body) {
  const errors = [];
  if (!body.name || typeof body.name !== "string" || !body.name.trim())
    errors.push("name is required and must be a non-empty string");
  if (!body.email || typeof body.email !== "string")
    errors.push("email is required");
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim()))
    errors.push("email must be a valid email address");
  if (body.role !== undefined && !VALID_ROLES.includes(body.role))
    errors.push(`role must be one of: ${VALID_ROLES.join(", ")}`);
  return errors;
}

function validateUpdateUser(body) {
  const errors = [];
  if (Object.keys(body).length === 0)
    errors.push("at least one field (name, email, role) must be provided");
  if (
    body.name !== undefined &&
    (typeof body.name !== "string" || !body.name.trim())
  )
    errors.push("name must be a non-empty string");
  if (
    body.email !== undefined &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())
  )
    errors.push("email must be a valid email address");
  if (body.role !== undefined && !VALID_ROLES.includes(body.role))
    errors.push(`role must be one of: ${VALID_ROLES.join(", ")}`);
  return errors;
}

module.exports = { validateCreateUser, validateUpdateUser };
