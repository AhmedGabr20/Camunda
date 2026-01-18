package com.example.expenseapproval.delegate;

import org.camunda.bpm.engine.delegate.DelegateExecution;
import org.camunda.bpm.engine.delegate.JavaDelegate;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

@Component("reminderNotificationDelegate")
public class ReminderNotificationDelegate implements JavaDelegate {

  private static final Logger LOGGER = LoggerFactory.getLogger(ReminderNotificationDelegate.class);

  @Override
  public void execute(DelegateExecution execution) {
    String employeeId = (String) execution.getVariable("employeeId");
    LOGGER.info("Reminder notification sent for employee {}", employeeId);
  }
}
