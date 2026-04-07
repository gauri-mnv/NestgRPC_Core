import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  // Ye line dhyan se dekho, 'createMicroservice' hona chahiye
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        package: 'hello',
        protoPath: join(__dirname, '../hello.proto'),
        url: 'localhost:5000',
      },
    },
  );
  await app.listen();
  console.log('gRPC Microservice is listening on localhost:5000');
}
bootstrap();
