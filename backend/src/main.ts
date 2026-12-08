import { Logger, ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const port = configService.get<number>('PORT') ?? 3000;
  const prefix = configService.get<string>('API_PREFIX') ?? 'api';
  const env = configService.get<string>('NODE_ENV') ?? 'production';
  const appName = configService.get<string>('APP_NAME') ?? 'NestJS API';

  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  app.setGlobalPrefix(prefix);
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    preflightContinue: false,
  });

  if (env === 'development') {
    const config = new DocumentBuilder()
      .setTitle(appName)
      .setDescription(`${appName} API documentation`)
      .setVersion('1.0')
      .build();
    const documentFactory = () => SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(`/${prefix}/docs`, app, documentFactory);
  }

  await app.listen(port);
  Logger.log(`Server is running on http://localhost:${port}/${prefix}`);
  if (env === 'development') {
    Logger.log(`Swagger is running on http://localhost:${port}/${prefix}/docs`);
  }
}
bootstrap();
