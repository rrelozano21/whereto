## Improvements Proposal

### Design a way to improve the performance of the system

Based on the current API implementation, the performance can be affected mainly in these areas:

- Flight searching
- Filtering
- Database access
- Server scalability

A suitable approach to improve performance is implementing caching for searching results, using a cache key generated from the applied filters. For example:
cacheKey = `${origin}:${destination}:${minDepartureTime}:${maxDepartureTime}:${maxDurationHours}:${preferredCarrier}`

With this approach we can expect:

- Reduced requests to external APIs and the database  
- Improved response time

As discussed in the meeting, caching should not be applied to critical actions such as purchasing a ticket or reserving a seat, or when searching flights directly from a real-time provider. However, in this specific use case caching can provide a significant improvement. We could set a short TTL (e.g., 60 seconds) so that if multiple users perform the same search within that time window, the system retrieves the data from cache instead of executing a new request.

Additional performance improvements:

- Implement pagination to avoid returning excessively big datasets in a single response
- Add database indexing to improve query execution time

Finally, implementing monitoring and performance metrics would allow us to detect problems quickly. An easy solution could be integrating prometheus for exporting metrics and grafana for visualization.

---

### How else might the project be made better?

Some improvements that could help make a more robust and scalable solution include:

- Adding observability like logs, metrics and tracing
- Adding input validation for example using joi, this help us to protect the API from invalid payloads
- Enforcing authentication and authorization
- Applying rate limiting to prevent excessive searching by a single user
- Implementing clean architecture to improve testability and maintainability
- Adding API documentation using OpenAPI/Swagger
