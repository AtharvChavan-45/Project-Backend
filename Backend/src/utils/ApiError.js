// Create our own custom Error class
// It extends the built-in JavaScript Error class
class ApiError extends Error {

    constructor(
        statuscode,                    // HTTP status code: 400, 404, 500 etc.
        message = "Something went wrong", // Default error message
        errors = [],                   // Additional error details
        stack = ""                     // Optional custom stack trace
    ) {

        // Call the parent Error class constructor
        // This sets the error message
        super(message)

        // Store HTTP status code
        this.statuscode = statuscode

        // Data will be null because this is an error response
        this.data = null

        // Store the error message
        this.message = message

        // Tell the frontend that the request was not successful
        this.success = false

        // Store additional errors, if any
        this.errors = errors


        // If a custom stack trace is provided
        if (stack) {

            // Use the provided stack trace
            this.stack = stack

        } else {

            // Automatically create a stack trace
            // starting from this ApiError object
            Error.captureStackTrace(this, this.constructor)
        }
    }
}

// Export ApiError so we can use it in other files
export { ApiError }

// Instead of creating a normal Error, we create our own error object with status code, 
// message, success, and additional errors.