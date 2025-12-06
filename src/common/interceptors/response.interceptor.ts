import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponse } from '@/common/interfaces/index'


@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {

    private getDefaultMessage(method: string): string {
        switch (method) {
            case 'POST':
                return 'Tao moi thanh cong';
            case 'PATCH':
                return 'cap nhat thanh cong';
            case 'DELETE':
                return 'Xoa thanh cong';
            case 'GET':
                return 'Lay du lieu thanh cong';
            default:
                return 'Yeu cau da hoan thanh';


        }

    }

    intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
        const request = context.switchToHttp().getRequest()
        const startTime = Number(request['startTime']);
        const endTime = Date.now();
        const takenTime = `${endTime - startTime}ms`;
        return next.
            handle()
            .pipe(
                map((data: any) => {
                    console.log("after:", data)
                    if (data && typeof data === 'object' && 'success' in data && 'message' in data) {
                        return data as ApiResponse<T>;
                    }

                    let finalMessage = this.getDefaultMessage(request.method);

                    if (data && typeof data === 'object' && 'message' in data) {
                        finalMessage = data.message as string;
                        delete data.message;

                        // const { message, ...rest } = data;
                        //  data = Object.keys(rest).length > 0 ? rest : null;

                    }

                    const transformedResponse = {
                        success: true,
                        message: finalMessage,
                        data,
                        date: new Date(),
                        path: request.url,
                        takenTime,
                    }
                    console.log(transformedResponse);
                    return transformedResponse;
                }
                ));
    }
}