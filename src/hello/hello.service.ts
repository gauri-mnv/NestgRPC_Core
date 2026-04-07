import { Injectable } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Injectable()
export class HelloService {
  @GrpcMethod('HelloService', 'SayHello')
  sayHello(data: { name: string }): { message: string } {
    console.log('Postman se request aayi! for hello', data);
    return { message: `Hello, ${data.name}!` };
  }
}
