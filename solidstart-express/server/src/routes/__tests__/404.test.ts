import request from 'supertest';
import app from '../../app.js';

describe('404 Error Handling', () => {
  it('should return 404 for non-existent routes', async () => {
    const response = await request(app)
      .get('/server/nonexistent')
      .expect(404);

    expect(response.body).toEqual({
      success: false,
      error: 'Route not found',
      message: "The requested route '/server/nonexistent' does not exist on this server",
      statusCode: 404,
      availableRoutes: [
        "GET /server/users",
        "GET /server/users/:id", 
        "POST /server/users",
        "PATCH /server/users/:id",
        "DELETE /server/users/:id",
        "GET /server/home"
      ]
    });
  });

  it('should return 404 for non-existent nested routes', async () => {
    const response = await request(app)
      .get('/server/users/invalid/action')
      .expect(404);

    expect(response.body).toEqual({
      success: false,
      error: 'Route not found',
      message: "GET /invalid/action is not a valid endpoint",
      availableRoutes: [
        "GET /users",
        "GET /users/:id",
        "POST /users",
        "PATCH /users/:id",
        "DELETE /users/:id",
      ],
    });
  });

  it('should return 404 for wrong HTTP methods on existing paths', async () => {
    const response = await request(app)
      .put('/server/users')
      .expect(404);

    expect(response.body).toEqual({
      success: false,
      error: 'Route not found',
      message: "PUT / is not a valid endpoint",
      availableRoutes: [
        "GET /users",
        "GET /users/:id", 
        "POST /users",
        "PATCH /users/:id",
        "DELETE /users/:id",
      ],
    });
  });

  it('should return 404 for routes outside /server path', async () => {
    const response = await request(app)
      .get('/api/users')
      .expect(404);

    expect(response.body).toEqual({
      success: false,
      error: 'Route not found',
      message: "The requested route '/api/users' does not exist on this server",
      statusCode: 404,
      availableRoutes: [
        "GET /server/users",
        "GET /server/users/:id", 
        "POST /server/users",
        "PATCH /server/users/:id",
        "DELETE /server/users/:id",
        "GET /server/home"
      ]
    });
  });

  it('should return proper JSON content-type for 404 responses', async () => {
    const response = await request(app)
      .get('/server/invalid')
      .expect(404)
      .expect('Content-Type', /application\/json/);

    expect(response.body).toHaveProperty('success', false);
    expect(response.body).toHaveProperty('error', 'Route not found');
    expect(response.body).toHaveProperty('statusCode', 404);
  });
});