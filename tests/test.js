import http from 'http';

fixture `API Test`;

test('GET /products returns data', async t => {
    await new Promise((resolve, reject) => {
        http.get('http://localhost:4000/products', (res) => {
            let data = '';

            res.on('data', chunk => data += chunk);

            res.on('end', () => {
                if (data.length > 0) {
                    resolve();
                } else {
                    reject(new Error('No data received'));
                }
            });
        }).on('error', reject);
    });

    await t.expect(true).ok();
});