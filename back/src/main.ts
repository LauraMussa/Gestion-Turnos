
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { NestFactory } from '@nestjs/core';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
    app.useGlobalPipes(new ValidationPipe({ 
    whitelist: true,                       
    forbidNonWhitelisted: true,            
    transform: true,                       
  }))
  app.enableCors();
  process.env.NODE_OPTIONS = '--dns-result-order=ipv4first';
  //  const port = process.env.PORT || 3000;
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
