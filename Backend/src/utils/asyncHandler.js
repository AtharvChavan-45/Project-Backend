// This asyncHandler is a wrapper function used in Express.js to handle errors from asynchronous route/controller functions.

// asyncHandler takes a function (usually an async controller function)
const asyncHandler = (requestHandler) => 
    // Return a new Express middleware function
    // req  = request
    // res  = response
    // next = next middleware / error handler
    (req,res,next) => {
        // Execute the requestHandler function
        // Promise.resolve() converts the result into a Promise
        // If the Promise gets rejected / an error occurs,
        // pass that error to Express's error-handling middleware
        Promise.resolve(requestHandler(req,res,next)).catch((error) => next(error))
    
}

export {asyncHandler}

    // asyncHandler receives a function (controller)
    // Return an async Express middleware function
// const asyncHandler = (fun) => async(req,res,next) => 
//     try {
            // Execute the controller function
            // await waits until the async function finishes
//         await fun(req,res,next)
//     } catch (error){
            // If an error occurs, send an error response
//         res.status(error.code || 500 ).json({
            // Tell the frontend that the request failed
//             success: false,
            // Send the error message
//             message: error.message
//         })
//     
// }

