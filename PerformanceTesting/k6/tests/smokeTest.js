import http from 'k6/http';
import { check } from 'k6';

export const options = {
    vus: 1,
    iterations: 5,

    thresholds: {
        checks: ['rate==1'],
        http_req_failed: ['rate<0.01'],
    },
};

export default function () {
    const response = http.get('https://api.demoblaze.com/entries');

    check(response, {
        'status is 200': (r) => r.status === 200,
    });
}