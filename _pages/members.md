---
layout: page
title: members
permalink: /members/
description: the people behind the lab
nav: true
nav_order: 2
---

<link rel="stylesheet" href="{{ '/assets/lab/lab.css' | relative_url }}">

{{ site.title }} was founded by researchers from Bangladesh who now study and work in Bangladesh, South Korea, Italy and Ireland. Member details are kept in `_data/members.yml`.

<div class="lab-grid">
{% for m in site.data.members %}
  <div class="lab-card lab-member">
    {% if m.photo %}
      <img class="lab-avatar" src="{{ m.photo | prepend: '/assets/img/members/' | relative_url }}" alt="{{ m.name }}" loading="lazy">
    {% else %}
      <div class="lab-avatar" aria-hidden="true">{{ m.initials }}</div>
    {% endif %}
    <div>
      <span class="lab-role">{{ m.role }}</span>
      <h3>{{ m.name }}</h3>
      <p class="lab-pos">{{ m.position }}</p>
      <p class="lab-aff">{{ m.affiliation }}</p>
      {% if m.interests and m.interests.size > 0 %}
        <ul class="lab-tags">
          {% for i in m.interests %}<li>{{ i }}</li>{% endfor %}
        </ul>
      {% endif %}
      {% if m.links and m.links.size > 0 %}
        <div class="lab-links">
          {% for l in m.links %}<a href="{{ l.url }}" target="_blank" rel="noopener">{{ l.label }}</a>{% endfor %}
        </div>
      {% endif %}
    </div>
  </div>
{% endfor %}
</div>

### Join us

We welcome researchers who want to collaborate and students who want to learn. See [mentorship]({{ '/mentorship/' | relative_url }}).
