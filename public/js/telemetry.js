/**
 * Telemetry & Analytics Engine Agnóstica para Lições Interativas.
 * Rastreia tempo por etapa, tentativas, erros conceituais e compila o JSON final.
 */

class LessonTelemetry {
  constructor(courseId, lessonId) {
    this.courseId = courseId || 'generic_course';
    this.lessonId = lessonId || 'generic_lesson';
    this.sessionId = 'sess_' + Math.random().toString(36).substring(2, 10);
    this.startTime = Date.now();
    this.stepsTelemetry = [];
    this.currentStepIndex = 0;
    this.currentStepStartTime = Date.now();
    this.currentStepAttempts = 0;
    this.currentStepErrors = [];
    this.isCompleted = false;
  }

  startStep(stepIndex, stepId, stepType) {
    this.currentStepIndex = stepIndex;
    this.currentStepId = stepId;
    this.currentStepType = stepType;
    this.currentStepStartTime = Date.now();
    this.currentStepAttempts = 0;
    this.currentStepErrors = [];
  }

  recordAttempt(isCorrect, stateSnapshot, errorFeedback) {
    this.currentStepAttempts += 1;
    if (!isCorrect) {
      this.currentStepErrors.push({
        attempt_number: this.currentStepAttempts,
        timestamp: new Date().toISOString(),
        state_snapshot: JSON.parse(JSON.stringify(stateSnapshot || {})),
        feedback_received: errorFeedback || {}
      });
    }
  }

  completeStep(finalState) {
    const timeSpent = Math.max(1, Math.round((Date.now() - this.currentStepStartTime) / 1000));
    const firstTry = this.currentStepAttempts === 1;

    this.stepsTelemetry.push({
      step_index: this.currentStepIndex + 1,
      step_id: this.currentStepId,
      step_type: this.currentStepType,
      attempts: this.currentStepAttempts,
      time_spent_seconds: timeSpent,
      first_try_success: firstTry,
      user_final_state: JSON.parse(JSON.stringify(finalState || {})),
      errors: this.currentStepErrors
    });
  }

  compileFinalPayload(totalSteps) {
    this.isCompleted = true;
    const endTime = Date.now();
    const totalDuration = Math.max(1, Math.round((endTime - this.startTime) / 1000));

    const totalAttempts = this.stepsTelemetry.reduce((acc, s) => acc + s.attempts, 0);
    const firstTryCount = this.stepsTelemetry.filter(s => s.first_try_success).length;
    const accuracyRate = this.stepsTelemetry.length > 0
      ? Number((firstTryCount / this.stepsTelemetry.length).toFixed(3))
      : 0;

    // Calculo de pontuacao pedagogica (base 100 por step com bonificacao de primeira tentativa)
    let score = 0;
    this.stepsTelemetry.forEach(s => {
      if (s.first_try_success) score += 100;
      else if (s.attempts === 2) score += 75;
      else score += 50;
    });

    const payload = {
      event: "lesson_completed",
      version: "1.0.0",
      metadata: {
        course_id: this.courseId,
        lesson_id: this.lessonId,
        session_id: this.sessionId,
        started_at: new Date(this.startTime).toISOString(),
        completed_at: new Date(endTime).toISOString(),
        total_duration_seconds: totalDuration
      },
      summary: {
        total_steps: totalSteps,
        completed_steps: this.stepsTelemetry.length,
        score: score,
        accuracy_rate: accuracyRate,
        first_try_correct_count: firstTryCount,
        total_attempts: totalAttempts
      },
      steps_telemetry: this.stepsTelemetry
    };

    // Dispara evento no DOM para qualquer integracao local
    window.dispatchEvent(new CustomEvent('lessonCompleted', { detail: payload }));

    // Se estiver em iframe (micro-frontend / LMS), notifica o container pai
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'GRADBIT_LESSON_COMPLETED', payload }, '*');
    }

    return payload;
  }
}

window.LessonTelemetry = LessonTelemetry;
