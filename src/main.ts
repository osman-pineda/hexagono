import { mongoConfig, server } from "./container";
import { FactoryRoute } from "./factory-route";
import { AppServer } from "./server";

(()=>{
    bootstrap();
})()

async function bootstrap() {
    await mongoConfig.connect();

    server.start();

}