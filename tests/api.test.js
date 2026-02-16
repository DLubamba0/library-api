const request = require("supertest");
const app = require("../server");

describe("Book API Tests", () => {

  test("GET /api/books - should return all books", async () => {
    const res = await request(app).get("/api/books");
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });


  test("GET /api/books/:id - valid id", async () => {
    const res = await request(app).get("/api/books/1");
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
  });


  test("GET /api/books/:id - invalid id", async () => {
    const res = await request(app).get("/api/books/999");
    expect(res.statusCode).toBe(404);
  });


  test("POST /api/books - create new book", async () => {
    const res = await request(app)
      .post("/api/books")
      .send({
        title: "New Book",
        author: "Test Author",
        available: true
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("New Book");
  });


  test("PUT /api/books/:id - update book", async () => {
    const res = await request(app)
      .put("/api/books/1")
      .send({ title: "Updated Title" });

    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Updated Title");
  });


  test("DELETE /api/books/:id - delete book", async () => {
    const res = await request(app).delete("/api/books/1");
    expect(res.statusCode).toBe(200);
  });


  test("DELETE /api/books/:id - invalid id", async () => {
    const res = await request(app).delete("/api/books/999");
    expect(res.statusCode).toBe(404);
  });

});
