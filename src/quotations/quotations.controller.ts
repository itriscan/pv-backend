import { Controller, Get } from "@nestjs/common";


@Controller({})
export class QuotationsController {
    @Get("/quotations")
    getHello(): string {
        return "Hello from QuotationsController";
    }

}