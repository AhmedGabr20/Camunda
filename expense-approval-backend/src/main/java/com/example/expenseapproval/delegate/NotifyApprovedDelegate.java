package com.example.expenseapproval.delegate;

import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component("notifyApprovedDelegate")
public class NotifyApprovedDelegate implements JavaDelegate {

  private static final Logger LOGGER = LoggerFactory.getLogger(NotifyApprovedDelegate.class);

  @Override
  public void execute(DelegateExecution execution) {
    String employeeId = (String) execution.getVariable("employeeId");
    LOGGER.info("Notification sent: Approved for employee {}", employeeId);
  }
}
