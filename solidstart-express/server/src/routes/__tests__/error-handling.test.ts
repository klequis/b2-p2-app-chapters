import request from 'supertest';
import express from 'express';

// Create a test app with error handling to test the error middleware
const createTestApp = () => {
  const app = express();
  
  app.use(express.json());
  
  // Route that throws an error to test error handling
  app.get('/test-error', (req, res, next) => {
    const error = new Error('Test error for middleware');
    next(error);
  });
  
  // Route that throws an error without calling next
  app.get('/test-throw', (req, res) => {
    throw new Error('Test thrown error');
  });
  
  // 404 handler
  app.use((req, res, next) => {
    res.status(404).json({
      success: false,
      error: 'Route not found',
      message: `The requested route '${req.originalUrl}' does not exist on this server`,
      statusCode: 404
    });
  });
  
  // Error handling middleware
  app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Server error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      message: err.message || 'An unexpected error occurred',
      statusCode: 500
    });
  });
  
  return app;
};

describe('Error Handling Middleware', () => {
  let testApp: express.Application;
  
  beforeEach(() => {
    testApp = createTestApp();
  });

  it('should handle errors passed to next()', async () => {
    const response = await request(testApp)
      .get('/test-error')
      .expect(500);

    expect(response.body).toEqual({
      success: false,
      error: 'Internal server error',
      message: 'Test error for middleware',
      statusCode: 500
    });
  });

  it('should return proper JSON content-type for error responses', async () => {
    const response = await request(testApp)
      .get('/test-error')
      .expect(500)
      .expect('Content-Type', /application\/json/);

    expect(response.body).toHaveProperty('success', false);
    expect(response.body).toHaveProperty('error', 'Internal server error');
    expect(response.body).toHaveProperty('statusCode', 500);
  });
});