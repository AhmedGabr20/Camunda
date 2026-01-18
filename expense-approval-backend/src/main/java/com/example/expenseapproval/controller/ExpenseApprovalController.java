package com.example.expenseapproval.controller;

import java.security.Principal;
import java.time.Instant;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import org.camunda.bpm.engine.RuntimeService;
import org.camunda.bpm.engine.TaskService;
import org.camunda.bpm.engine.task.Task;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ExpenseApprovalController {

  private final RuntimeService runtimeService;
  private final TaskService taskService;

  public ExpenseApprovalController(RuntimeService runtimeService, TaskService taskService) {
    this.runtimeService = runtimeService;
    this.taskService = taskService;
  }

  @PostMapping("/process/start")
  public ResponseEntity<Map<String, Object>> startProcess(@RequestBody StartProcessRequest request) {
    Map<String, Object> variables = new HashMap<>();
    variables.put("employeeId", request.employeeId());
    variables.put("amount", request.amount());
    variables.put("description", request.description());
    variables.put("receiptDate", request.receiptDate());

    var instance = runtimeService.startProcessInstanceByKey("expense-approval", variables);

    return ResponseEntity.ok(Map.of(
        "processInstanceId", instance.getProcessInstanceId(),
        "definitionId", instance.getProcessDefinitionId()
    ));
  }

  @GetMapping("/tasks")
  public ResponseEntity<List<TaskSummary>> getTasks(Principal principal) {
    String username = principal.getName();
    List<Task> tasks = taskService.createTaskQuery()
        .taskCandidateOrAssigned(username)
        .orderByTaskCreateTime()
        .desc()
        .list();

    List<TaskSummary> summaries = tasks.stream()
        .map(task -> new TaskSummary(
            task.getId(),
            task.getName(),
            task.getAssignee(),
            task.getProcessInstanceId(),
            task.getCreateTime().toInstant(),
            taskService.getVariables(task.getId())
        ))
        .toList();

    return ResponseEntity.ok(summaries);
  }

  @GetMapping("/tasks/{taskId}")
  public ResponseEntity<TaskSummary> getTask(@PathVariable String taskId) {
    Task task = taskService.createTaskQuery().taskId(taskId).singleResult();
    if (task == null) {
      return ResponseEntity.notFound().build();
    }

    TaskSummary summary = new TaskSummary(
        task.getId(),
        task.getName(),
        task.getAssignee(),
        task.getProcessInstanceId(),
        task.getCreateTime().toInstant(),
        taskService.getVariables(task.getId())
    );

    return ResponseEntity.ok(summary);
  }

  @PostMapping("/tasks/{taskId}/complete")
  public ResponseEntity<Map<String, Object>> completeTask(
      @PathVariable String taskId,
      @RequestBody Map<String, Object> variables,
      Principal principal
  ) {
    Task task = taskService.createTaskQuery().taskId(taskId).singleResult();
    if (task == null) {
      return ResponseEntity.notFound().build();
    }
    String username = principal.getName();
    if (task.getAssignee() == null) {
      taskService.claim(taskId, username);
    }
    taskService.complete(taskId, variables);

    return ResponseEntity.ok(Map.of("taskId", taskId, "status", "completed"));
  }

  public record StartProcessRequest(
      String employeeId,
      Double amount,
      String description,
      String receiptDate
  ) {}

  public record TaskSummary(
      String id,
      String name,
      String assignee,
      String processInstanceId,
      Instant createdAt,
      Map<String, Object> variables
  ) {}
}
