import request from 'supertest';
import express from 'express';

// Mock the database functions before importing the router
const mockGetItems = jest.fn();
const mockAddItem = jest.fn();
const mockUpdateItem = jest.fn();
const mockDeleteItem = jest.fn();

jest.mock('../../db/index.js', () => ({
  getItems: mockGetItems,
  addItem: mockAddItem,
  updateItem: mockUpdateItem,
  deleteItem: mockDeleteItem,
}));

// Mock the utility functions
jest.mock('../../utils/index.js', () => ({
  log: jest.fn(),
}));

jest.mock('../../utils/logFn.js', () => ({
  logFn: jest.fn(),
}));

jest.mock('../../utils/isArray.js', () => ({
  isArray: jest.fn(),
}));

// Import the router after mocking
import carsRouter from '../cars.js';

describe('Cars Router', () => {
  let app: express.Application;

  beforeEach(() => {
    // Create a fresh Express app for each test
    app = express();
    app.use(express.json());
    app.use('/cars', carsRouter);
    
    // Clear all mocks before each test
    jest.clearAllMocks();
  });

  describe('GET /cars', () => {
    it('should return all cars when cars exist', async () => {
      const mockCars = [
        { id: 1, make: 'Toyota', model: 'Camry', year: 2020, miles: 25000 },
        { id: 2, make: 'Honda', model: 'Civic', year: 2019, miles: 35000 },
      ];
      
      mockGetItems.mockResolvedValue(mockCars);

      const response = await request(app)
        .get('/cars')
        .expect(200);

      expect(response.body).toEqual(mockCars);
      expect(mockGetItems).toHaveBeenCalledWith('cars');
    });

    it('should return empty array when no cars exist', async () => {
      mockGetItems.mockResolvedValue([]);

      const response = await request(app)
        .get('/cars')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('cars');
    });

    it('should return empty array when getItems returns null', async () => {
      mockGetItems.mockResolvedValue(null);

      const response = await request(app)
        .get('/cars')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('cars');
    });

    it('should handle database errors gracefully', async () => {
      mockGetItems.mockRejectedValue(new Error('Database error'));

      await request(app)
        .get('/cars')
        .expect(500);

      expect(mockGetItems).toHaveBeenCalledWith('cars');
    });
  });

  describe('GET /cars/:id', () => {
    const mockCars = [
      { id: 1, make: 'Toyota', model: 'Camry', year: 2020, miles: 25000 },
      { id: 2, make: 'Honda', model: 'Civic', year: 2019, miles: 35000 },
    ];

    it('should return specific car when car exists', async () => {
      mockGetItems.mockResolvedValue(mockCars);

      const response = await request(app)
        .get('/cars/1')
        .expect(200);

      expect(response.body).toEqual([{ id: 1, make: 'Toyota', model: 'Camry', year: 2020, miles: 25000 }]);
      expect(mockGetItems).toHaveBeenCalledWith('cars');
    });

    it('should handle invalid ID parameter', async () => {
      const response = await request(app)
        .get('/cars/invalid')
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Invalid ID parameter',
        message: 'ID must be a valid positive number',
      });
      expect(mockGetItems).not.toHaveBeenCalled();
    });

    it('should return empty array when car does not exist', async () => {
      mockGetItems.mockResolvedValue(mockCars);

      const response = await request(app)
        .get('/cars/999')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('cars');
    });

    it('should return empty array when no cars exist', async () => {
      mockGetItems.mockResolvedValue([]);

      const response = await request(app)
        .get('/cars/1')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('cars');
    });

    it('should return empty array when getItems returns null', async () => {
      mockGetItems.mockResolvedValue(null);

      const response = await request(app)
        .get('/cars/1')
        .expect(200);

      expect(response.body).toEqual([]);
      expect(mockGetItems).toHaveBeenCalledWith('cars');
    });

    it('should handle string ID parameters correctly', async () => {
      mockGetItems.mockResolvedValue(mockCars);

      const response = await request(app)
        .get('/cars/2')
        .expect(200);

      expect(response.body).toEqual([{ id: 2, make: 'Honda', model: 'Civic', year: 2019, miles: 35000 }]);
    });
  });

  describe('POST /cars', () => {
    it('should create a new car successfully', async () => {
      const newCar = { make: 'Ford', model: 'F-150', year: 2022, miles: 10000 };
      const createdCar = { id: 3, make: 'Ford', model: 'F-150', year: 2022, miles: 10000 };
      
      mockAddItem.mockResolvedValue(createdCar);

      const response = await request(app)
        .post('/cars')
        .send(newCar)
        .expect(201);

      expect(response.body).toEqual({ success: true, data: createdCar });
      expect(mockAddItem).toHaveBeenCalledWith('cars', newCar);
    });

    it('should handle missing miles field (defaults to 0)', async () => {
      const inputCar = { make: 'BMW', model: 'X5', year: 2021 };
      const expectedCar = { make: 'BMW', model: 'X5', year: 2021, miles: 0 };
      const createdCar = { id: 3, make: 'BMW', model: 'X5', year: 2021, miles: 0 };
      
      mockAddItem.mockResolvedValue(createdCar);

      const response = await request(app)
        .post('/cars')
        .send(inputCar)
        .expect(201);

      expect(response.body).toEqual({ success: true, data: createdCar });
      expect(mockAddItem).toHaveBeenCalledWith('cars', expectedCar);
    });

    it('should handle missing required fields', async () => {
      const response = await request(app)
        .post('/cars')
        .send({})
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Validation failed',
        message: 'Invalid car data provided',
      });
      expect(mockAddItem).not.toHaveBeenCalled();
    });

    it('should handle database errors during creation', async () => {
      const newCar = { make: 'Tesla', model: 'Model 3', year: 2023, miles: 5000 };
      
      mockAddItem.mockRejectedValue(new Error('Database error'));

      await request(app)
        .post('/cars')
        .send(newCar)
        .expect(500);

      expect(mockAddItem).toHaveBeenCalledWith('cars', newCar);
    });
  });

  describe('PATCH /cars/:id', () => {
    it('should update car successfully', async () => {
      const updateData = { make: 'Updated Make', model: 'Updated Model', miles: 50000 };
      const expectedCarData = { id: 1, make: 'Updated Make', model: 'Updated Model', miles: 50000 };
      
      mockUpdateItem.mockResolvedValue(expectedCarData);

      const response = await request(app)
        .patch('/cars/1')
        .send(updateData)
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockUpdateItem).toHaveBeenCalledWith('cars', expectedCarData);
    });

    it('should handle invalid ID parameter', async () => {
      const updateData = { make: 'Updated Make' };

      const response = await request(app)
        .patch('/cars/invalid')
        .send(updateData)
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Validation failed',
        message: 'Invalid car data provided',
      });
      expect(mockUpdateItem).not.toHaveBeenCalled();
    });

    it('should handle empty ID parameter', async () => {
      const updateData = { make: 'Updated Make' };

      const response = await request(app)
        .patch('/cars/')
        .send(updateData)
        .expect(404); // Express will return 404 for missing route parameter

      expect(mockUpdateItem).not.toHaveBeenCalled();
    });

    it('should handle empty request body', async () => {
      const expectedCarData = { id: 1 };
      
      mockUpdateItem.mockResolvedValue(expectedCarData);

      const response = await request(app)
        .patch('/cars/1')
        .send({})
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockUpdateItem).toHaveBeenCalledWith('cars', expectedCarData);
    });

    it('should handle database errors during update', async () => {
      const updateData = { make: 'Updated Make' };
      
      mockUpdateItem.mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .patch('/cars/1')
        .send(updateData)
        .expect(500);

      expect(response.body).toEqual({
        success: false,
        error: 'Internal server error',
        message: 'Server: Database error',
      });
    });

    it('should handle non-Error exceptions', async () => {
      const updateData = { make: 'Updated Make' };
      
      mockUpdateItem.mockRejectedValue('String error');

      const response = await request(app)
        .patch('/cars/1')
        .send(updateData)
        .expect(500);

      expect(response.body).toEqual({
        success: false,
        error: 'Internal server error',
        message: 'Server; Unknown error',
      });
    });

    it('should handle all update fields', async () => {
      const updateData = { 
        make: 'Audi', 
        model: 'A4', 
        year: 2023, 
        miles: 15000 
      };
      const expectedCarData = { 
        id: 5, 
        make: 'Audi', 
        model: 'A4', 
        year: 2023, 
        miles: 15000 
      };
      
      mockUpdateItem.mockResolvedValue(expectedCarData);

      const response = await request(app)
        .patch('/cars/5')
        .send(updateData)
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockUpdateItem).toHaveBeenCalledWith('cars', expectedCarData);
    });
  });

  describe('DELETE /cars/:id', () => {
    it('should delete car successfully', async () => {
      mockDeleteItem.mockResolvedValue(true);

      const response = await request(app)
        .delete('/cars/1')
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockDeleteItem).toHaveBeenCalledWith('cars', 1);
    });

    it('should handle invalid ID parameter', async () => {
      const response = await request(app)
        .delete('/cars/invalid')
        .expect(400);

      expect(response.body).toMatchObject({
        success: false,
        error: 'Invalid ID parameter',
        message: 'ID must be a valid positive number',
      });
      expect(mockDeleteItem).not.toHaveBeenCalled();
    });

    it('should handle database errors during deletion', async () => {
      mockDeleteItem.mockRejectedValue(new Error('Database error'));

      const response = await request(app)
        .delete('/cars/1')
        .expect(500);

      expect(response.body).toEqual({
        success: false,
        error: 'Internal server error',
        message: 'Database error',
      });
      expect(mockDeleteItem).toHaveBeenCalledWith('cars', 1);
    });

    it('should handle non-Error exceptions during deletion', async () => {
      mockDeleteItem.mockRejectedValue('String error');

      const response = await request(app)
        .delete('/cars/1')
        .expect(500);

      expect(response.body).toEqual({
        success: false,
        error: 'Internal server error',
        message: 'Unknown error',
      });
    });

    it('should handle string ID parameters', async () => {
      mockDeleteItem.mockResolvedValue(true);

      const response = await request(app)
        .delete('/cars/42')
        .expect(200);

      expect(response.body).toEqual({ success: true });
      expect(mockDeleteItem).toHaveBeenCalledWith('cars', 42);
    });

    // Note: ID validation is commented out in the actual route
    // If it gets uncommented, add these tests:
    /*
    it('should handle invalid ID parameter', async () => {
      const response = await request(app)
        .delete('/cars/invalid')
        .expect(400);

      expect(response.body).toEqual({
        success: false,
        error: 'Invalid ID parameter',
        message: 'ID must be a valid number',
      });
      expect(mockDeleteItem).not.toHaveBeenCalled();
    });
    */
  });

  describe('Catch-all route', () => {
    it('should handle unmatched routes with proper error message', async () => {
      const response = await request(app)
        .put('/cars/1') // PUT is not supported
        .expect(404);

      expect(response.body).toEqual({
        success: false,
        error: 'Route not found',
        message: 'PUT /1 is not a valid endpoint',
        availableRoutes: [
          'GET /cars',
          'GET /cars/:id',
          'POST /cars',
          'PATCH /cars/:id',
          'DELETE /cars/:id',
        ],
      });
    });

    it('should handle unmatched paths', async () => {
      const response = await request(app)
        .get('/cars/1/invalid')
        .expect(404);

      expect(response.body).toEqual({
        success: false,
        error: 'Route not found',
        message: 'GET /1/invalid is not a valid endpoint',
        availableRoutes: [
          'GET /cars',
          'GET /cars/:id',
          'POST /cars',
          'PATCH /cars/:id',
          'DELETE /cars/:id',
        ],
      });
    });
  });
});