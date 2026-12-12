// faq.js - FAQ accordion logic with expand/collapse
(function() {
  'use strict';

  const list = document.querySelector('.faq-list');
  if (!list) return;

  const answers = new Set(
    Array.from(list.querySelectorAll('.faq-item')).map((item) => item.querySelector('.faq-answer')).filter(Boolean)
  );
  const releaseTimers = new WeakMap();

  let openQuestion = null;
  let openAnswer = null;

  function clearRelease(answer) {
    if (!answer) return;
    const timer = releaseTimers.get(answer);
    if (timer) {
      clearTimeout(timer);
      releaseTimers.delete(answer);
    }
  }

  function releaseCap(answer) {
    clearRelease(answer);
    answer.style.maxHeight = 'none';
  }

  function collapse(answer) {
    clearRelease(answer);
    // A fully open answer has no height cap. Pin the current height first so
    // the max-height transition has a numeric starting point.
    if (answer.style.maxHeight === 'none') {
      answer.style.maxHeight = answer.scrollHeight + 'px';
      void answer.offsetHeight;
    }
    answer.classList.remove('is-open');
    answer.style.maxHeight = '0';
  }

  // Delegated transitionend: release the px cap once, instead of one
  // listener per answer.
  function handleTransitionEnd(event) {
    if (event.propertyName === 'max-height' && event.target.classList.contains('is-open')) {
      releaseCap(event.target);
    }
  }

  function handleQuestionClick(event) {
    const question = event.target.closest('.faq-question');
    if (!question || !list.contains(question)) return;

    const item = question.closest('.faq-item');
    const answer = item && item.querySelector('.faq-answer');
    if (!answer) return;

    const isOpen = question.getAttribute('aria-expanded') === 'true';

    // Single-open: close only the tracked open item (no full-list scan).
    if (openAnswer && openAnswer !== answer) {
      collapse(openAnswer);
      openQuestion && openQuestion.setAttribute('aria-expanded', 'false');
      openQuestion = null;
      openAnswer = null;
    }

    if (isOpen) {
      collapse(answer);
      question.setAttribute('aria-expanded', 'false');
      openQuestion = null;
      openAnswer = null;
      return;
    }

    question.setAttribute('aria-expanded', 'true');
    answer.classList.add('is-open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
    openQuestion = question;
    openAnswer = answer;

    // Reduced motion has no transition (so no transitionend), and a dropped
    // transition must never leave the cap stuck: release it now or on a
    // timer that mirrors the transition duration.
    const duration = parseFloat(window.getComputedStyle(answer).transitionDuration) || 0;
    if (duration === 0) {
      releaseCap(answer);
    } else {
      clearRelease(answer);
      releaseTimers.set(
        answer,
        setTimeout(function() {
          releaseCap(answer);
        }, duration * 1000 + 100)
      );
    }
  }

  list.addEventListener('click', handleQuestionClick);
  list.addEventListener('transitionend', handleTransitionEnd);

  function cleanup() {
    list.removeEventListener('click', handleQuestionClick);
    list.removeEventListener('transitionend', handleTransitionEnd);
    answers.forEach(clearRelease);
  }

  // Listen for Astro page transitions to cleanup before swap
  document.addEventListener('astro:before-swap', cleanup);
})();
