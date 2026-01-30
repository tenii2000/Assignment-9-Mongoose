export const globalErrorHandling=(error,req, res ,next) => {
        const status = error.cause?.status ?? 500;
        const response = {
            error_message: error.message || 'Something went wrong',
        };
     
        if (process.env.NODE_ENV === 'development' && error.stack) {
            response.stack = error.stack.split('\n').map(line => line.trim());
        }
        res.status(status).json(response);
    }

    export const ErrorException=({message="Fail",cause=undefined}={})=>{
        throw new Error(message,{cause})
    }
    export const NotFoundErrorException=(message,extra={})=>{
        return ErrorException({message,cause:{status:404},extra})



    }
    export const ConflictException=(message,extra={})=>{
        return ErrorException({message,cause:{status:409},extra})



    }