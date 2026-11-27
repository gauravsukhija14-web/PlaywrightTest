const{test, expect} =require('@playwright/test')
test('verify get request', async({request}) =>
    {
    const response=await request.get('https://jsonplaceholder.typicode.com/users/1');
    expect(response.status()).toBe(200);
    const responseBody= await response.json();
    expect(responseBody.id).toBe(1);
    expect(responseBody).toHaveProperty('name');
    expect(responseBody).toHaveProperty('email');
    console.log(responseBody);
});