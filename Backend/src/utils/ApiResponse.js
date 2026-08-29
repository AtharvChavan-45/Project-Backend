// Create a custom class for standard API responses
class ApiResponse {

    constructor(
        statusCode,              // HTTP status code: 200, 201, etc.
        data,                    // Actual data we want to send to frontend
        message = "Success"      // Default message
    ) {

        // Store the HTTP status code
        this.statusCode = statusCode

        // Store the actual response data
        this.data = data

        // Store the response message
        this.message = message

        // If statusCode is less than 400,
        // consider the request successful
        this.success = statusCode < 400
    }
}

//This ApiResponse class is basically the opposite/helper of ApiError. 
// It is used to create a standard format for successful API responses.