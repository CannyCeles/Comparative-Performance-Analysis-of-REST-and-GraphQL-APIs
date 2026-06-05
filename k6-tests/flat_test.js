import http from "k6/http";
import { check, sleep } from "k6";

export default function () {
  const apiType = __ENV.API_TYPE || "rest";
  let res;
  if (apiType === "rest") {
    res = http.get("http://localhost:4000/api/students");
  } else if (apiType === "graphql") {
    const query = `
      query {
        students {
          id
          name
          age
          email
          gpa
          graduation_year
        }
      }
    `;
    const headers = { "Content-Type": "application/json" };
    res = http.post("http://localhost:5000/graphql", JSON.stringify({ query }), { headers });
  } else if (apiType === "graphql_http") {
    const query = `
      query {
        students {
          id
          name
          age
          email
          gpa
          graduation_year
        }
      }
    `;
    const headers = { "Content-Type": "application/json" };
    res = http.post("http://localhost:5001/graphql", JSON.stringify({ query }), { headers });
  }
  check(res, {
    "status is 200": (r) => r.status === 200
  });
  sleep(1);
}
