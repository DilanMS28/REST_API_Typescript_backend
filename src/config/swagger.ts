import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options: swaggerJSDoc.Options = {
    swaggerDefinition: {
        openapi: "3.0.0",
        tags: [
            {name: "Products", description: "API operations related to products"},
        ],
        info: {
            title: "REST API with Node.js / Express / TypeScript",
            version: "1.0.0",
            description: "API Docs for Products"
        }
    },
    apis: ["./src/router.ts"]
}

const swaggerSpec = swaggerJSDoc(options);

//personalizar el swagger ui
const swaggerUiOptions: SwaggerUiOptions = {
    customCss: `
        .topbar-wrapper .link{
            content: url("https://lh3.googleusercontent.com/a/ACg8ocLsFF8kQnmSPezjEXQXI_gUpVHl8AKj_ulR6ucVSnJwnLIQj5Q=s400-c");
            height: 80px;
            width: auto;
        }
    `,
    customSiteTitle: "Documentación REST API Express / TypeScript"

}
export default swaggerSpec;
export { swaggerUiOptions };