---
layout: page
title: mentorship
permalink: /mentorship/
description: research guidance for students in Bangladesh
nav: true
nav_order: 4

# Paste the link to your application form (for example a Google Form) here to show an "Apply" button.
apply_url:
# Optional contact email shown on this page.
contact_email:
---

<link rel="stylesheet" href="{{ '/assets/lab/lab.css' | relative_url }}">

Many students in Bangladesh want to do research but don't know where to start: which problem to pick, how to read papers, how to run a fair experiment, or how to write it up. Most of us were in the same place a few years ago. This programme is how we try to help.

### What we offer

<div class="lab-grid">
  <div class="lab-card">
    <h3>Reading groups</h3>
    <p>Online sessions where we read one paper together, explain it in plain words, and discuss what could be done next.</p>
  </div>
  <div class="lab-card">
    <h3>Guided projects</h3>
    <p>Small research projects with a member as mentor, from choosing a question to running experiments and writing a paper.</p>
  </div>
  <div class="lab-card">
    <h3>Writing and review help</h3>
    <p>Feedback on drafts, theses and posters before they are submitted, and help responding to reviewers.</p>
  </div>
  <div class="lab-card">
    <h3>Higher-study guidance</h3>
    <p>Advice on master's and PhD applications, research statements and funded positions, from members who went through it in Korea and Europe.</p>
  </div>
</div>

### Who can apply

Undergraduate and master's students, and recent graduates, at any university in Bangladesh. You don't need previous publications. We look for curiosity, basic programming skills (Python is enough), and time: about 5 to 8 hours a week.

### How it works

<ol class="lab-steps">
  <li><strong>Apply</strong> with a short note: what you study, what interests you, and what you have built or tried.</li>
  <li><strong>Meet</strong> a member for a short online call to find a topic that fits your interests and our themes.</li>
  <li><strong>Start small</strong>: reproduce a recent paper's result, then extend it with a question of your own.</li>
  <li><strong>Share</strong> your work: a report, a code repository, and where it is good enough, a paper written together.</li>
</ol>

<div class="lab-callout">
{% if page.apply_url and page.apply_url != "" %}
  <p><a class="lab-button" href="{{ page.apply_url }}" target="_blank" rel="noopener">Apply for mentorship</a></p>
{% else %}
  <p><strong>Applications open soon.</strong> The first call for students will be announced in the news on the <a href="{{ '/' | relative_url }}">home page</a>.</p>
{% endif %}
{% if page.contact_email and page.contact_email != "" %}
  <p>Questions? Email <a href="mailto:{{ page.contact_email }}">{{ page.contact_email }}</a>.</p>
{% endif %}
</div>

### What we ask

Be honest about your time, credit everyone's contributions, and never copy text, data or results without permission. Authorship on papers is agreed at the start of a project and follows contribution. Mentorship is free; we never charge students.
