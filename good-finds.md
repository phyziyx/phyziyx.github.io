---
layout: default
title: Good Finds
description: Blogs, talks and threads worth your time.
permalink: /good-finds/
---

# Good Finds

Things I keep coming back to: writing, talks and threads that changed how I
think about software.

<div class="finds-page" data-finds>
  <div class="finds-filter" data-finds-filter role="group" aria-label="Filter good finds by type">
    <button type="button" class="filter-button is-active" data-filter="all" aria-pressed="true">All</button>
    {%- for section in site.data.good_finds %}
    {%- if section.items.size > 0 %}
    <button type="button" class="filter-button" data-filter="{{ section.category | slugify }}" aria-pressed="false">{{ section.category | escape }} <span class="filter-count">{{ section.items.size }}</span></button>
    {%- endif %}
    {%- endfor %}
  </div>

  {%- for section in site.data.good_finds %}
  {%- if section.items.size > 0 %}
  <section class="finds-section" data-finds-section="{{ section.category | slugify }}">
    <h2>{{ section.category | escape }} <span class="finds-count">{{ section.items.size }}</span></h2>
    <ul class="finds-list">
      {%- for item in section.items %}
      <li class="find-item">
        <a class="find-title" href="{{ item.url | relative_url }}" target="_blank" rel="noopener noreferrer">{{ item.title | escape }}</a>
        {%- if item.author %}
        <p class="find-meta">{{ item.author | escape }}</p>
        {%- endif %}
        {%- if item.note %}
        <p class="find-note">{{ item.note | escape }}</p>
        {%- endif %}
      </li>
      {%- endfor %}
    </ul>
  </section>
  {%- endif %}
  {%- endfor %}
</div>
