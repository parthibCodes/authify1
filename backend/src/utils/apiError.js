class apiError extends Error{
    constructor(statusCode,message="Something went wrong",errors=[],stack){
        this.statusCode = statusCode;
        super(message);
        this.errors = errors;
        this.data = null;
        this.success = false;
        if(stack){
            this.stack = stack;
        }
        else{
            Error.captureStackTrace(this,this.constructor);
        }
    }
}

export {apiError};