import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe, } from '@nestjs/common'
import { TransformInterceptor } from './common/interceptors/response.interceptor';
import { AllExceptionFilter } from './common/filters/all-exception.filter';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  //global Interceptor
  app.useGlobalInterceptors(new TransformInterceptor());
  console.log("TransformInterceptor loaded:", TransformInterceptor);



  //console.log("ENV PATH CHECK =", fs.existsSync(".env"));
  //console.log("CURRENT DIR =", process.cwd());
  //console.log("DB_USERNAME =", process.env.DB_USERNAME);


  //activate global pipe
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
  //activate global exception filter
  app.useGlobalFilters(new AllExceptionFilter());
  //swagger
  const config = new DocumentBuilder()
    .setTitle('Fastfood APIs')
    .setDescription('Build api cho website ban do an nhanh')
    .setVersion('1.0')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, documentFactory);
  await app.listen(process.env.PORT ?? 3000);

}
bootstrap();
