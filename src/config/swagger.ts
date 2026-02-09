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
            content: url("https://lh3.googleusercontent.com/ogw/AF2bZyhbYGth75ZllxX_fvUdc4c7ULHVHVdsnJMcsgV93bNLNg=s32-c-mo");
            height: 48px;
            width: auto;
        }
    `,
    customSiteTitle: "Documentación REST API Express / TypeScript"

}
export default swaggerSpec;
export { swaggerUiOptions };