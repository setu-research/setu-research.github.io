---
layout: about
title: home
permalink: /
subtitle: Secure, Explainable, Trustworthy and Unified AI &middot; <em>setu</em> (সেতু) means bridge in Bangla

selected_papers: false # turn on once _bibliography/papers.bib has papers marked selected={true}
social: false # turn on once _data/socials.yml has the lab's links

announcements:
  enabled: true # shows the news items from the _news folder
  scrollable: true
  limit: 5

latest_posts:
  enabled: false
---

<link rel="stylesheet" href="{{ '/assets/lab/lab.css' | relative_url }}">

<p class="lab-tagline">
{{ site.title }} is a collaborative research group. We study how machines can learn together from data that stays where it is, and we help students in Bangladesh take their first steps into research.
</p>

<!-- Network animation. Settings: data-density (dots), data-speed, data-distance (link length), data-height -->
<div class="network-hero" data-density="1.6" data-speed="0.45" data-distance="120" data-height="320"></div>
<script src="{{ '/assets/js/network-hero.js' | relative_url }}" defer></script>

A <em>setu</em> joins places that stay where they are. Our members met in Korea and now work in Bangladesh, Korea, Italy and Ireland, and the lab is the bridge between us, and between students in Bangladesh and research. Like the network above, our members and ideas keep moving, meeting and forming new connections.

<div class="lab-grid">
  <div class="lab-card">
    <h3>Research</h3>
    <p>Federated and graph learning, trustworthy AI, edge intelligence, and language and vision models.</p>
    <p class="lab-who"><a href="{{ '/research/' | relative_url }}">Our research themes &rarr;</a></p>
  </div>
  <div class="lab-card">
    <h3>Mentorship</h3>
    <p>Reading groups, project guidance and paper-writing help for students in Bangladesh who are new to research.</p>
    <p class="lab-who"><a href="{{ '/mentorship/' | relative_url }}">How to join &rarr;</a></p>
  </div>
  <div class="lab-card">
    <h3>Open collaboration</h3>
    <p>We are a distributed group. We share ideas, code and reviews openly and welcome collaborators from anywhere.</p>
    <p class="lab-who"><a href="{{ '/members/' | relative_url }}">Meet the members &rarr;</a></p>
  </div>
</div>
