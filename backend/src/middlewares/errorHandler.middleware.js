const { HTTPSTATUS } = require("../config/http.config");
const { AppError } = require("../utils/app.error");
const { ZodError} = require("zod");
const { ErrorCodeEnum } = require("../enum/error-code.enums");

const formatZodError = (res, error) => {
    const errors = error?.issues?.map((err) => ({
        field: err.path.join("."),
        message: err.message,
    }));

    return res.status(HTTPSTATUS.BAD_REQUEST).json({
        message: "Validation failed",
        errors: errors,
        errorCode: ErrorCodeEnum.VALIDATION_ERROR,
        success:false
    });
};

const errorHandler = (error, req, res, next) => {

    console.error(
        `Error Occurred on PATH: ${req.path}`,
        error
    );

    // Invalid JSON
    if (error instanceof SyntaxError) {
        return res.status(HTTPSTATUS.BAD_REQUEST).json({
            message: "Invalid JSON format. Please check your request body.",
        });
    }

    // Zod validation error
    if (error instanceof ZodError) {
        return formatZodError(res, error);
    }

    // Custom application error
    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            message: error.message,
            errorCode: error.errorCode,
        });
    }

    // Unknown/unexpected error
    return res.status(HTTPSTATUS.INTERNAL_SERVER_ERROR).json({
        message: "Internal Server Error",
    });
};

module.exports = errorHandler;