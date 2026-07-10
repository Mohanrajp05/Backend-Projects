const request = require('supertest');
const { app } = require('./server');

describe('Express Customer Form API Tests', () => {
  test('POST /submit - Success with valid body data', async () => {
    const response = await request(app)
      .post('/submit')
      .send({
        name: 'John Doe',
        email: 'john@example.com',
        message: 'This is a test message'
      });
    
    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toContain('application/json');
    expect(response.body).toHaveProperty('success', true);
    expect(response.body).toHaveProperty('message', 'Form submitted successfully!');
    expect(response.body.data).toEqual({
      name: 'John Doe',
      email: 'john@example.com',
      message: 'This is a test message'
    });
  });

  test('POST /submit - Works even with empty values', async () => {
    const response = await request(app)
      .post('/submit')
      .send({});
    
    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('success', true);
  });
});
