# Expense Approval Backend

## Run

```bash
./mvnw spring-boot:run
```

The application starts on `http://localhost:8080` and Camunda Webapps are available at `http://localhost:8080/camunda`.

## API

- `POST /api/process/start`
- `GET /api/tasks`
- `GET /api/tasks/{taskId}`
- `POST /api/tasks/{taskId}/complete`
