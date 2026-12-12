// Turns a Mongoose error into a simple object for the form: { budget: "Budget cannot be negative" }.
// Returns null when the error is not about the form, then the controller calls next(error).
export function getFormErrors(error) {
  const errors = {};

  if (error.name === "ValidationError") {
    Object.values(error.errors).forEach((fieldError) => {
      errors[fieldError.path] = getMessage(fieldError);
    });
    return errors;
  }

  // findByIdAndUpdate throws a CastError (not a ValidationError) for text in a number or date field.
  // A CastError for _id means a broken link, so it is not a form error.
  if (error.name === "CastError" && error.path !== "_id") {
    errors[error.path] = getMessage(error);
    return errors;
  }

  return null;
}

function getMessage(fieldError) {
  // The text of a CastError ("Cast to Number failed...") is not clear for users.
  if (fieldError.name === "CastError") {
    return `Wrong value in the field "${fieldError.path}"`;
  }
  return fieldError.message;
}
