---
layout: page
permalink: /publications/
title: publications
description: papers from the lab, newest first
nav: true
nav_order: 3
---

<!-- _pages/publications.md -->

Our first papers as {{ site.title }} are in preparation. Lab papers will appear here as they are published.

To add a paper, put its BibTeX entry in `_bibliography/papers.bib`. Add `selected = {true}` to show it on the home page too.

{% include bib_search.liquid %}

<div class="publications">

{% bibliography %}

</div>
