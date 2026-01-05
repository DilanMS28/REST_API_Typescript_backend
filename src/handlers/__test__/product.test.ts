import request from "supertest";
import server from "../../server";

describe("POST /api/products", () => {

  it("Should display validation errors", async () => {
    const response = await request(server).post("/api/products").send({});
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("errors");
    expect(response.body.errors).toHaveLength(4);

    //respuestas no esperadas
    expect(response.status).not.toBe(404);
    expect(response.body.errors).not.toHaveLength(2);
  });

  it("Should validate that the price is greater than 0", async () => {
    const response = await request(server).post("/api/products").send({
        name: "Test Product",
        price: 0
    });
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("errors");
    expect(response.body.errors).toHaveLength(1);

    //respuestas no esperadas
    expect(response.status).not.toBe(404);
    expect(response.body.errors).not.toHaveLength(2);
  });

  it("Should validate that the price is a number and greater than 0", async () => {
    const response = await request(server).post("/api/products").send({
        name: "Test Product",
        price: "hola"
    });
    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty("errors");
    expect(response.body.errors).toHaveLength(2);

    //respuestas no esperadas
    expect(response.status).not.toBe(404);
    expect(response.body.errors).not.toHaveLength(4);
  });

  it("Should create a new product and return it", async () => {
    const response = await request(server).post("/api/products").send({
      name: "Test Product",
      price: 19.99,
    });

    //respuestas esperadas
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty("data");

    //respuestas no esperadas
    expect(response.status).not.toBe(404);
    expect(response.status).not.toBe(200);
    expect(response.body).not.toHaveProperty("errors");
  });
});

describe("GET /api/products", () => {
  it("should check if api/products endpoint exists", async () => {
    const response = await request(server).get("/api/products");
    expect(response.status).not.toBe(404);
  })


  it("GET a JSON response with products", async () => {
      const response = await request(server).get("/api/products");
      expect(response.status).toBe(200);
      expect(response.headers["content-type"]).toMatch(/json/);
      expect(response.body.data).toHaveLength(1);

      //respuestas no esperadas
      expect(response.body).not.toHaveProperty("errors");
      expect(response.status).not.toBe(404);

  })
})
