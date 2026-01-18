package com.example.expenseapproval.delegate;

import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component("notifyRejectedDelegate")
public class NotifyRejectedDelegate implements JavaDelegate {

  private static final Logger LOGGER = LoggerFactory.getLogger(NotifyRejectedDelegate.class);

  @Override
  public void execute(DelegateExecution execution) {
    String employeeId = (String) execution.getVariable("employeeId");
    LOGGER.info("Notification sent: Rejected for employee {}", employeeId);
  }
}
