class WorkflowEngine {
  constructor(workflow) { this.workflow = workflow; this.currentStepIndex = 0; this.data = {}; }
  getCurrentStep() { return this.workflow.steps[this.currentStepIndex]; }
  nextStep(stepData) { Object.assign(this.data, stepData); this.currentStepIndex = Math.min(this.currentStepIndex + 1, this.workflow.steps.length - 1); return this.getCurrentStep(); }
  previousStep() { this.currentStepIndex = Math.max(this.currentStepIndex - 1, 0); return this.getCurrentStep(); }
  getProgress() { return { current: this.currentStepIndex + 1, total: this.workflow.steps.length, percent: Math.round(((this.currentStepIndex + 1) / this.workflow.steps.length) * 100) }; }
  isComplete() { return this.currentStepIndex === this.workflow.steps.length - 1 && Object.keys(this.data).length > 0; }
  getData() { return { ...this.data }; }
}
module.exports = { WorkflowEngine };
