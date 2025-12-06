import { ExceptionFilter, Catch, ArgumentsHost, HttpException, HttpStatus, Logger } from '@nestjs/common';
import { Request, Response } from 'express';
import { ApiResponse } from 'src/common/interfaces/index'
@Catch()
export class AllExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionFilter.name);
    catch(exception: unknown, host: ArgumentsHost) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        let status: number;
        let message: string = "Co loi xay ra";
        let error: any;

        //khi loi co chu dich ( biet truoc - loi http)
        if (exception instanceof HttpException) {
            status = exception.getStatus();
            const exceptionResponse = exception.getResponse();

            if (typeof exceptionResponse === 'string') {
                message = exceptionResponse;
            }
            else if (typeof exceptionResponse === 'object') {
                const exceptionObj = exceptionResponse as Record<string, any>;
                message = exceptionObj.message || exceptionObj.error || 'Co loi xay ra';

                //loi validate DTO
                if (Array.isArray(exceptionObj.message)) {
                    message = " Du lieu khong hop le ";
                    error = exceptionObj.message;
                }


            }



        }
        else {
            //Loi ngoai y muon 
            status = HttpStatus.INTERNAL_SERVER_ERROR;

            message = "He Thong dang co loi";

            this.logger.error(exception);


        }
        const errResponse: ApiResponse<any> = {
            success: false,
            message,
            ...(error && error),
            date: new Date(),
            path: request.url,
        }
        response.status(status).json(errResponse);
    }

}