import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { GrpcMethod } from '@nestjs/microservices';
import { HelloService } from './hello/hello.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly helloService: HelloService,
  ) {}

  @GrpcMethod('HelloService', 'SayHello')
  sayHello(data: { name: string }) {
    return this.helloService.sayHello(data);
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
