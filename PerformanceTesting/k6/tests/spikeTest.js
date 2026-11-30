import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
    stages: [
        { duration: '5s', target: 1},
        { duration: '15s', target: 1},
        { duration: '5s', target: 10},
        { duration: '15s', target: 10},
        { duration: '5s', target: 1},
        { duration: '15s', target: 1},
        { duration: '5s', target: 0 },
    ],
    thresholds: {
        http_req_failed: ['rate<0.01'],
        http_req_duration: ['p(95)<1000'],
    }
};

export default function () {
    const response = http.get('https://api.demoblaze.com/entries');

    check(response, {
        'status is 200': (r) => r.status === 200,
    });

    sleep(2);
}