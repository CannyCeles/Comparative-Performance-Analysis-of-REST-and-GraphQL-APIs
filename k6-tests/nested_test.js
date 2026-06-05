import http from "k6/http";
import { check, sleep } from "k6";

export default function () {
  const apiType = __ENV.API_TYPE || "rest";
  const studentId = "3336";
  let res;
  if (apiType === "rest") {
    const studentRes = http.get(`http://localhost:4000/api/students/${studentId}`);
    if (studentRes.status === 200) {
      const student = JSON.parse(studentRes.body);
      const streamRes = http.get(`http://localhost:4000/api/streams/${student.stream_id}`);
      if (streamRes.status === 200) {
        const stream = JSON.parse(streamRes.body);
        const collegeRes = http.get(`http://localhost:4000/api/colleges/${stream.college_id}`);
        check(collegeRes, {
          "status is 200": (r) => r.status === 200
        });
      }
    }
  } else if (apiType === "graphql") {
    const query = `
      query {
        student(id: "${studentId}") {
          name
          stream {
            name
            college {
              name
            }
          }
        }
      }
    `;
    const headers = { "Content-Type": "application/json" };
    res = http.post("http://localhost:5000/graphql", JSON.stringify({ query }), { headers });
    check(res, {
      "status is 200": (r) => r.status === 200
    });
  } else if (apiType === "graphql_http") {
    const query = `
      query {
        student(id: "${studentId}") {
          name
          stream {
            name
            college {
              name
            }
          }
        }
      }
    `;
    const headers = { "Content-Type": "application/json" };
    res = http.post("http://localhost:5001/graphql", JSON.stringify({ query }), { headers });
    check(res, {
      "status is 200": (r) => r.status === 200
    });
  }
  sleep(1);
}
